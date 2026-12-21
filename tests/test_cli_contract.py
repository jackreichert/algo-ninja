"""Subprocess contract for the current CLI, in a disposable checkout.

State-changing commands run only against tests/fixtures/cli and a temporary
copy. They never read or write a learner's .dojo.
"""

from __future__ import annotations

import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
from datetime import datetime
from pathlib import Path

import pytest

from dojo.catalog import discover, resolve

ROOT = Path(__file__).resolve().parents[1]
FIXTURES = ROOT / "tests" / "fixtures" / "cli" / "katas"
SCRIPT = Path(sys.prefix) / "bin" / "dojo"

BAD_PY = "def mark():\n    return False\n"
BAD_JS = "export function mark() {\n  return false;\n}\n"
CHECKOUT_PROJECT = """\
[project]
name = "algo-dojo-cli-fixture"
version = "0.0.0"
requires-python = ">=3.11"

[tool.pytest.ini_options]
pythonpath = ["."]
addopts = "-q --import-mode=importlib"
"""
COMMANDS = (
    "list",
    "patterns",
    "next",
    "show",
    "lesson",
    "attempts",
    "hint",
    "redo",
    "reset",
    "clear",
    "drill",
    "grade",
    "test",
    "submit",
    "check",
)


class Result:
    def __init__(self, args: list[str], entry: str, code: int, out: str, err: str) -> None:
        self.args = args
        self.entry = entry
        self.code = code
        self.out = out
        self.err = err


def hash_tree(root: Path) -> dict[str, str]:
    if not root.exists():
        return {}
    found = {}
    for path in root.rglob("*"):
        if not path.is_file():
            continue
        if any(part in {"__pycache__", ".pytest_cache"} for part in path.parts):
            continue
        if path.suffix == ".pyc":
            continue
        found[path.relative_to(root).as_posix()] = hashlib.sha256(path.read_bytes()).hexdigest()
    return found


def sheet_bytes(checkout: Path) -> dict[str, bytes]:
    names = {"solution.py", "solution.js", "stub.py", "stub.js"}
    return {
        path.relative_to(checkout).as_posix(): path.read_bytes()
        for path in (checkout / "katas").rglob("*")
        if path.is_file() and path.name in names
    }


@pytest.fixture(scope="session", autouse=True)
def worktree_course_stays_put():
    def fingerprint() -> dict[str, object]:
        dojo = ROOT / ".dojo"
        return {
            "katas": hash_tree(ROOT / "katas"),
            "dojo": hash_tree(dojo) if dojo.exists() else None,
        }

    before = fingerprint()
    yield
    assert fingerprint() == before


def script_path() -> Path:
    if not SCRIPT.is_file():
        raise AssertionError("Missing dojo script. Run uv sync --frozen first.")
    return SCRIPT


def make_checkout(tmp_path: Path) -> Path:
    checkout = tmp_path / "checkout"
    shutil.copytree(
        ROOT / "dojo",
        checkout / "dojo",
        ignore=shutil.ignore_patterns("__pycache__", "*.pyc"),
    )
    shutil.copytree(FIXTURES, checkout / "katas")
    shutil.copy2(ROOT / "katas" / "conftest.py", checkout / "katas" / "conftest.py")
    shutil.copy2(ROOT / "package.json", checkout / "package.json")
    (checkout / "pyproject.toml").write_text(CHECKOUT_PROJECT, encoding="utf-8")
    return checkout


def read(checkout: Path, relative: str) -> str:
    return (checkout / relative).read_text(encoding="utf-8")


def write(checkout: Path, relative: str, text: str) -> None:
    path = checkout / relative
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding="utf-8")


def load_json(checkout: Path, relative: str):
    return json.loads(read(checkout, relative))


def save_json(checkout: Path, relative: str, payload: object) -> None:
    write(checkout, relative, json.dumps(payload, indent=2) + "\n")


def invoke(checkout: Path, args: list[str], *, entry: str = "module", env: dict[str, str] | None = None) -> Result:
    if entry == "module":
        command = [sys.executable, "-m", "dojo", *args]
    elif entry == "script":
        command = [str(script_path()), *args]
    else:
        raise AssertionError(entry)
    merged = os.environ.copy()
    merged["PYTHONPATH"] = str(checkout)
    merged["PYTHONDONTWRITEBYTECODE"] = "1"
    merged.pop("DOJO_REFERENCE", None)
    merged.pop("DOJO_SUBMIT", None)
    if env:
        merged.update(env)
    completed = subprocess.run(
        command,
        cwd=checkout,
        env=merged,
        text=True,
        encoding="utf-8",
        capture_output=True,
        check=False,
    )
    return Result(args, entry, completed.returncode, completed.stdout, completed.stderr)


def _changed(before: dict[str, str], after: dict[str, str]) -> list[str]:
    keys = set(before) | set(after)
    return sorted(key for key in keys if before.get(key) != after.get(key))


def _report(result: Result, before: dict[str, str], after: dict[str, str], problems: list[str]) -> str:
    command = "dojo " + " ".join(result.args) if result.args else "dojo"
    changed = _changed(before, after)[:30]
    return (
        f"{command} via {result.entry}\n"
        + "\n".join(problems)
        + f"\nexit: {result.code}\n"
        + f"changed: {changed}\n"
        + f"stdout:\n{result.out[:2000]}\n"
        + f"stderr:\n{result.err[:2000]}"
    )


def check(
    checkout: Path,
    args: list[str],
    code: int = 0,
    *,
    entry: str = "module",
    env: dict[str, str] | None = None,
    out_has: tuple[str, ...] = (),
    out_lacks: tuple[str, ...] = (),
    err_has: tuple[str, ...] = (),
) -> Result:
    before = hash_tree(checkout)
    result = invoke(checkout, args, entry=entry, env=env)
    after = hash_tree(checkout)
    problems = []
    if result.code != code:
        problems.append(f"exit {result.code} != {code}")
    if str(ROOT) in result.out or str(ROOT) in result.err:
        problems.append("output contains the worktree path")
    for part in out_has:
        if part not in result.out:
            problems.append(f"stdout missing {part!r}")
    for part in out_lacks:
        if part in result.out:
            problems.append(f"stdout has {part!r}")
    for part in err_has:
        if part not in result.err:
            problems.append(f"stderr missing {part!r}")
    if problems:
        raise AssertionError(_report(result, before, after, problems))
    return result


def catalog_rows(checkout: Path) -> list[list[object]]:
    code = (
        "import json\n"
        "from dojo.catalog import discover\n"
        "print(json.dumps([[kata.id, kata.order, kata.slug] for kata in discover()]))\n"
    )
    merged = os.environ.copy()
    merged["PYTHONPATH"] = str(checkout)
    merged["PYTHONDONTWRITEBYTECODE"] = "1"
    completed = subprocess.run(
        [sys.executable, "-c", code],
        cwd=checkout,
        env=merged,
        text=True,
        encoding="utf-8",
        capture_output=True,
        check=False,
    )
    assert completed.returncode == 0, completed.stderr
    return json.loads(completed.stdout)


def assert_session(checkout: Path, *, ids: list[str], lang: str, timed: bool, budget: int | None) -> None:
    data = load_json(checkout, ".dojo/session.json")
    assert data["kata_ids"] == ids
    assert data["lang"] == lang
    assert data["timed"] is timed
    assert data["budget_minutes"] == budget
    datetime.fromisoformat(data["started_at"])


def test_module_and_script_entry_points(tmp_path: Path) -> None:
    repo_dojo = ROOT / ".dojo"
    before_dojo = hash_tree(repo_dojo) if repo_dojo.exists() else {}
    checkout = make_checkout(tmp_path)
    assert not (checkout / "web").exists()
    assert not (checkout / "node_modules").exists()
    for entry in ("module", "script"):
        listed = check(checkout, ["--help"], entry=entry)
        for name in COMMANDS:
            assert name in listed.out
    assert check(checkout, ["list"]).out == check(checkout, ["list"], entry="script").out
    submitted = check(checkout, ["submit", "01"], entry="script", out_has=("Solved 01-alpha-mark.",))
    assert "Say the cost." in submitted.out
    progress = load_json(checkout, ".dojo/progress.json")
    assert progress["01"]["passed"] is True
    assert progress["01"]["solved_at"]
    after_dojo = hash_tree(repo_dojo) if repo_dojo.exists() else {}
    assert after_dojo == before_dojo
    assert checkout.resolve() != ROOT.resolve()


def test_study_commands_defaults_filters_and_selectors(tmp_path: Path) -> None:
    checkout = make_checkout(tmp_path)
    save_json(
        checkout,
        ".dojo/progress.json",
        {
            "01": {"passed": True, "solves": 2, "solved_at": "2026-11-25T12:00:00+00:00"},
            "02": {"passed_js": True, "solves_js": 1, "solved_at_js": "2026-11-25T13:00:00+00:00"},
        },
    )
    sheets = sheet_bytes(checkout)
    progress = read(checkout, ".dojo/progress.json")

    listed = check(checkout, ["list"], out_has=("py     js",), out_lacks=("dojo drill --lang js",))
    rows = {line.split()[0]: line for line in listed.out.splitlines() if line[:1].isdigit()}
    assert rows["01"].rstrip().endswith("open") and "solved" in rows["01"]
    assert rows["02"].rstrip().endswith("solved") and "open" in rows["02"]
    py_list = check(checkout, ["list", "--lang", "py"], out_lacks=("Language:",))
    py_rows = {line.split()[0]: line for line in py_list.out.splitlines() if line[:1].isdigit()}
    assert py_rows["01"].rstrip().endswith("solved")
    assert py_rows["02"].rstrip().endswith("open")
    js_list = check(checkout, ["list", "--lang", "js"], out_has=("Language: js", "dojo drill --lang js"))
    js_rows = {line.split()[0]: line for line in js_list.out.splitlines() if line[:1].isdigit()}
    assert js_rows["01"].rstrip().endswith("open")
    assert js_rows["02"].rstrip().endswith("solved")

    both = check(checkout, ["patterns"], out_has=("py open", "js solved"))
    assert re.search(r"markers\s+1\s+1\s+1\s+1", both.out)
    assert re.search(r"windows\s+1\s+0\s+1\s+0", both.out)
    py_patterns = check(checkout, ["patterns", "--lang", "py"], out_lacks=("Language:",))
    assert re.search(r"markers\s+1\s+1", py_patterns.out)
    js_patterns = check(checkout, ["patterns", "--lang", "js"], out_has=("Language: js",))
    assert re.search(r"markers\s+1\s+1", js_patterns.out)
    assert re.search(r"windows\s+1\s+0", js_patterns.out)

    check(checkout, ["next"], out_has=("Next: 02-alpha-mine", "uv run dojo drill 02\n"), out_lacks=("--lang js",))
    check(checkout, ["next", "--lang", "js"], out_has=("Next: 01-alpha-mark", "--lang js"))
    check(checkout, ["next", "--pattern", "windows"], out_has=("Next: 03-gamma-window",))
    check(checkout, ["next", "--pattern", "markers"], out_has=("Next: 02-alpha-mine",))
    check(
        checkout,
        ["next", "--pattern", "nope"],
        code=1,
        out_has=("No kata has a pattern matching 'nope'.",),
    )

    shown = check(
        checkout,
        ["show", "01"],
        out_has=("Last solved: 2026-11-25 12:00 UTC  py  (2 solves)", "# Alpha mark"),
    )
    check(checkout, ["show", "01", "--lang", "js"], out_has=("Last solved: never", "js"))
    for token in ("alpha-mark", "01-alpha-mark", "Alpha mark", "alpha-ma"):
        assert check(checkout, ["show", token]).out == shown.out
    assert sheet_bytes(checkout) == sheets
    assert read(checkout, ".dojo/progress.json") == progress

    save_json(
        checkout,
        ".dojo/progress.json",
        {"01": {"solves": 1}, "02": {"solves": 1}, "03": {"solves": 1}},
    )
    done = check(checkout, ["next"], out_has=("Every kata in that set is marked solved.",))
    assert "Next:" not in done.out


def test_clear_with_and_without_lang(tmp_path: Path) -> None:
    checkout = make_checkout(tmp_path)
    py_sheet = "katas/easy/alpha-mark/solution.py"
    js_sheet = "katas/easy/alpha-mark/solution.js"
    write(checkout, py_sheet, "def mark():\n    return True  # kept\n")
    write(checkout, js_sheet, "export function mark() {\n  return true; // kept\n}\n")
    write(checkout, ".dojo/attempts/01-20261125T143954Z.py", "archived py\n")
    write(checkout, ".dojo/attempts/01-20261125T150000Z.js", "archived js\n")
    save_json(checkout, ".dojo/hints.json", {"01": 2, "02": 1})
    both = {
        "passed": True,
        "solves": 2,
        "solved_at": "2026-11-25T12:00:00+00:00",
        "passed_js": True,
        "solves_js": 1,
        "solved_at_js": "2026-11-25T13:00:00+00:00",
    }
    other = {"passed": True, "solves": 4, "solved_at": "2026-11-20T00:00:00+00:00"}
    save_json(checkout, ".dojo/progress.json", {"01": both, "02": other})
    sheets = sheet_bytes(checkout)
    archives = hash_tree(checkout / ".dojo" / "attempts")
    hints = read(checkout, ".dojo/hints.json")

    check(checkout, ["clear", "01", "--lang", "py"], out_has=("01-alpha-mark  py open  js solved", "The sheet is unchanged."))
    progress = load_json(checkout, ".dojo/progress.json")
    assert "passed" not in progress["01"]
    assert "solves" not in progress["01"]
    assert "solved_at" not in progress["01"]
    assert progress["01"]["passed_js"] is True
    assert progress["01"]["solves_js"] == 1
    assert progress["01"]["solved_at_js"] == "2026-11-25T13:00:00+00:00"
    assert progress["02"] == other

    check(checkout, ["clear", "01", "--lang", "js"], out_has=("01-alpha-mark  py open  js open",))
    progress = load_json(checkout, ".dojo/progress.json")
    assert "01" not in progress
    assert progress["02"] == other

    save_json(checkout, ".dojo/progress.json", {"01": both, "02": other})
    check(checkout, ["clear", "01"], out_has=("py open", "js open", "The sheet is unchanged."))
    progress = load_json(checkout, ".dojo/progress.json")
    assert "01" not in progress
    assert progress["02"] == other
    assert sheet_bytes(checkout) == sheets
    assert hash_tree(checkout / ".dojo" / "attempts") == archives
    assert read(checkout, ".dojo/hints.json") == hints
    assert "# kept" in read(checkout, py_sheet)
    assert "kept" in read(checkout, js_sheet)


def test_redo_and_reset_keep_a_passing_sheet_solved(tmp_path: Path) -> None:
    checkout = make_checkout(tmp_path)
    py_sheet = "katas/easy/alpha-mark/solution.py"
    js_sheet = "katas/easy/alpha-mark/solution.js"
    mine_py = "katas/easy/alpha-mine/solution.py"
    mine_js = "katas/easy/alpha-mine/solution.js"
    py_before = read(checkout, py_sheet)
    js_before = read(checkout, js_sheet)
    mine_py_before = read(checkout, mine_py)
    mine_js_before = read(checkout, mine_js)
    write(checkout, ".dojo/attempts/01-20261125T143954Z.py", "older py\n")
    write(checkout, ".dojo/attempts/01-20261125T143954Z-2.py", "newer py\n")
    write(checkout, ".dojo/attempts/01-20261125T150000Z.js", "older js\n")
    save_json(checkout, ".dojo/hints.json", {"01": 2, "02": 2})
    save_json(
        checkout,
        ".dojo/session.json",
        {
            "kata_ids": ["01"],
            "started_at": "2020-01-01T00:00:00+00:00",
            "timed": True,
            "lang": "py",
        },
    )
    save_json(
        checkout,
        ".dojo/progress.json",
        {
            "01": {
                "passed": True,
                "solves": 2,
                "solved_at": "2026-11-25T12:00:00+00:00",
                "passed_js": True,
                "solves_js": 1,
                "solved_at_js": "2026-11-25T13:00:00+00:00",
            },
            "02": {
                "passed": True,
                "solves": 1,
                "solved_at": "2026-11-20T00:00:00+00:00",
                "passed_js": True,
                "solved_at_js": "2026-11-21T00:00:00+00:00",
            },
        },
    )
    seeded = {
        "01-20261125T143954Z.py": (checkout / ".dojo/attempts/01-20261125T143954Z.py").read_bytes(),
        "01-20261125T143954Z-2.py": (checkout / ".dojo/attempts/01-20261125T143954Z-2.py").read_bytes(),
        "01-20261125T150000Z.js": (checkout / ".dojo/attempts/01-20261125T150000Z.js").read_bytes(),
    }

    check(checkout, ["redo", "01"], out_has=("Both sheets for 01-alpha-mark are blank.", "Hints are closed again."))
    # redo archives Python before JavaScript and closes hints in that pass.
    py_record = _archived(checkout, "01", "py", seeded)
    js_record = _archived(checkout, "01", "js", seeded)
    assert py_record["passed"] is True and py_record["hints"] == 2 and py_record["minutes"] > 0
    assert js_record["passed"] is True and js_record["hints"] == 0 and "minutes" not in js_record
    assert (checkout / ".dojo/attempts" / str(py_record["file"])).read_text(encoding="utf-8") == py_before
    assert (checkout / ".dojo/attempts" / str(js_record["file"])).read_text(encoding="utf-8") == js_before
    assert read(checkout, py_sheet) == read(checkout, "katas/easy/alpha-mark/stub.py")
    assert read(checkout, js_sheet) == read(checkout, "katas/easy/alpha-mark/stub.js")
    for name, content in seeded.items():
        assert (checkout / ".dojo/attempts" / name).read_bytes() == content
    progress = load_json(checkout, ".dojo/progress.json")
    assert progress["01"]["passed"] is False and progress["01"]["solves"] == 3
    assert progress["01"]["solved_at"] == "2026-11-25T12:00:00+00:00"
    assert progress["01"]["passed_js"] is False and progress["01"]["solves_js"] == 2
    assert progress["01"]["solved_at_js"] == "2026-11-25T13:00:00+00:00"
    assert load_json(checkout, ".dojo/hints.json")["01"] == 0
    check(checkout, ["next"], out_has=("Next: 03-gamma-window",), out_lacks=("01-alpha-mark", "02-alpha-mine"))
    check(checkout, ["next", "--lang", "js"], out_has=("Next: 03-gamma-window",), out_lacks=("01-alpha-mark",))
    third = check(checkout, ["attempts", "01", "3"])
    assert third.out == py_before

    check(checkout, ["reset", "02", "--lang", "js"], out_lacks=("Both sheets",))
    mine_archive = _archived(checkout, "02", "js", {})
    assert mine_archive["passed"] is True and mine_archive["hints"] == 2
    assert "minutes" not in mine_archive
    assert (checkout / ".dojo/attempts" / str(mine_archive["file"])).read_text(encoding="utf-8") == mine_js_before
    assert read(checkout, mine_js) == read(checkout, "katas/easy/alpha-mine/stub.js")
    assert read(checkout, mine_py) == mine_py_before
    progress = load_json(checkout, ".dojo/progress.json")
    assert progress["02"]["passed"] is True and progress["02"]["solves"] == 1
    assert progress["02"]["passed_js"] is False and progress["02"]["solves_js"] == 1
    assert progress["02"]["solved_at_js"] == "2026-11-21T00:00:00+00:00"
    check(checkout, ["next", "--lang", "js"], out_has=("Next: 03-gamma-window",), out_lacks=("02-alpha-mine",))


def _archived(checkout: Path, kata_id: str, lang: str, seeded: dict[str, bytes]) -> dict:
    records = [
        json.loads(line)
        for line in read(checkout, ".dojo/attempts.jsonl").splitlines()
        if line.strip()
    ]
    fresh = [
        record
        for record in records
        if record["kata"] == kata_id and record["lang"] == lang and record["file"] not in seeded
    ]
    assert len(fresh) == 1
    return fresh[0]


def test_attempts_numbering_collision_and_filters(tmp_path: Path) -> None:
    checkout = make_checkout(tmp_path)
    check(checkout, ["attempts"], out_has=("No archived sheets.",))
    check(checkout, ["attempts", "--lang", "js"], out_has=("No archived sheets.",))
    write(checkout, ".dojo/attempts/01-20261125T143954Z.py", "older py\n")
    write(checkout, ".dojo/attempts/01-20261125T143954Z-2.py", "newer py\n")
    write(checkout, ".dojo/attempts/01-20261125T150000Z.js", "js sheet\n")
    listed = (
        "01 alpha-mark  py\n"
        "1  2026-11-25 14:39\n"
        "2  2026-11-25 14:39\n"
        "\n"
        "01 alpha-mark  js\n"
        "1  2026-11-25 15:00\n"
    )
    assert check(checkout, ["attempts"]).out == listed
    assert check(checkout, ["attempts", "--lang", "py"]).out == listed.split("\n\n")[0] + "\n"
    assert check(checkout, ["attempts", "--lang", "js"]).out == "01 alpha-mark  js\n1  2026-11-25 15:00\n"
    assert check(checkout, ["attempts", "01"]).out == "01 alpha-mark  py\n1  2026-11-25 14:39\n2  2026-11-25 14:39\n"
    assert check(checkout, ["attempts", "01", "1"]).out == "older py\n"
    assert check(checkout, ["attempts", "01", "2"]).out == "newer py\n"
    assert check(checkout, ["attempts", "01", "--lang", "js", "1"]).out == "js sheet\n"
    check(checkout, ["attempts", "01", "3"], code=1, out_has=("No sheet 3 for 01-alpha-mark py.",))
    check(checkout, ["attempts", "02"], out_has=("No archived sheets for 02-alpha-mine py.",))
    (checkout / ".dojo/attempts/01-20261125T143954Z.py").unlink()
    check(
        checkout,
        ["attempts", "01", "1"],
        code=1,
        out_has=("Archived sheet 01-20261125T143954Z.py is missing.",),
    )


def test_hint_ladder_reset_and_open_drill(tmp_path: Path) -> None:
    checkout = make_checkout(tmp_path)
    first = check(checkout, ["hint", "01"], out_has=("Hint 1 of 3 for 01-alpha-mark", "First nudge.", "dojo hint 01"))
    assert "Second nudge." not in first.out
    assert load_json(checkout, ".dojo/hints.json")["01"] == 1
    second = check(checkout, ["hint", "01"], out_has=("Hint 2 of 3 for 01-alpha-mark", "Second nudge."))
    assert "Third nudge." not in second.out
    check(
        checkout,
        ["hint", "01", "--all"],
        out_has=("All 3 hints for 01-alpha-mark", "First nudge.", "Second nudge.", "Third nudge.", "That is the last nudge."),
    )
    assert load_json(checkout, ".dojo/hints.json")["01"] == 3
    check(checkout, ["hint", "01", "--reset"], out_has=("Hints for 01-alpha-mark are closed again.",))
    assert load_json(checkout, ".dojo/hints.json")["01"] == 0

    save_json(
        checkout,
        ".dojo/session.json",
        {"kata_ids": ["03"], "started_at": "2026-11-25T14:00:00+00:00", "timed": True, "lang": "py"},
    )
    check(checkout, ["hint"], out_has=("03-gamma-window", "Hint 1 of 3"), out_lacks=("01-alpha-mark",))
    (checkout / ".dojo/session.json").unlink()
    save_json(checkout, ".dojo/progress.json", {"01": {"solves": 1}, "02": {"solves": 1}})
    check(checkout, ["hint"], out_has=("03-gamma-window", "Hint 2 of 3"), out_lacks=("01-alpha-mark",))
    check(checkout, ["hint", "--lang", "js"], out_has=("01-alpha-mark", "Hint 1 of 3"), out_lacks=("03-gamma-window",))


def test_drill_sessions_and_grade(tmp_path: Path) -> None:
    checkout = make_checkout(tmp_path)
    save_json(
        checkout,
        ".dojo/progress.json",
        {
            "01": {"passed": True, "solves": 1, "solved_at": "2026-11-25T12:00:00+00:00"},
            "02": {"passed_js": True, "solves_js": 1, "solved_at_js": "2026-11-25T13:00:00+00:00"},
        },
    )
    progress = read(checkout, ".dojo/progress.json")
    save_json(
        checkout,
        ".dojo/session.json",
        {
            "kata_ids": ["03"],
            "started_at": "2026-11-25T14:00:00+00:00",
            "budget_minutes": 25,
            "timed": True,
            "lang": "js",
        },
    )
    check(checkout, ["grade"], out_has=("Budget: 25 min.", "over the budget"), out_lacks=("Solved",))
    assert load_json(checkout, ".dojo/session.json")["started_at"] == "2026-11-25T14:00:00+00:00"
    assert _last_round(checkout)["lang"] == "js" and _last_round(checkout)["passed"] is True
    assert read(checkout, ".dojo/progress.json") == progress

    opened = check(checkout, ["drill"], out_has=("Budget: 40 min.", "02-alpha-mine", "uv run dojo grade\n"))
    assert "01-alpha-mark" not in opened.out and "--lang js" not in opened.out
    assert_session(checkout, ids=["02"], lang="py", timed=True, budget=40)
    pair = check(checkout, ["drill", "--pair"], out_has=("Budget: 45 min.", "02-alpha-mine", "03-gamma-window"))
    assert "--lang js" not in pair.out
    assert_session(checkout, ids=["02", "03"], lang="py", timed=True, budget=45)
    check(checkout, ["drill", "--lang", "js"], out_has=("Budget: 15 min.", "01-alpha-mark", "uv run dojo grade --lang js"))
    assert_session(checkout, ids=["01"], lang="js", timed=True, budget=15)
    check(checkout, ["drill", "--pair", "--lang", "js"], out_has=("01-alpha-mark", "03-gamma-window"))
    assert_session(checkout, ids=["01", "03"], lang="js", timed=True, budget=40)
    check(checkout, ["drill", "--pair", "--pattern", "windows"], out_has=("03-gamma-window", "Budget: 25 min."))
    assert_session(checkout, ids=["03"], lang="py", timed=True, budget=25)
    check(checkout, ["drill", "--pattern", "nope"], code=1, out_has=("No open kata matches that drill.",))
    assert_session(checkout, ids=["03"], lang="py", timed=True, budget=25)
    check(checkout, ["drill", "01"], out_has=("01-alpha-mark", "Budget: 15 min."))
    assert_session(checkout, ids=["01"], lang="py", timed=True, budget=15)
    check(
        checkout,
        ["drill", "--untimed", "--lang", "js", "03"],
        out_has=("No clock.", "03-gamma-window", "uv run dojo grade --lang js"),
    )
    assert_session(checkout, ids=["03"], lang="js", timed=False, budget=None)
    check(checkout, ["grade"], out_has=("Untimed round. Tests are the grade.",), out_lacks=("Solved", "Time:"))
    assert _last_round(checkout)["lang"] == "js" and _last_round(checkout)["timed"] is False
    assert read(checkout, ".dojo/progress.json") == progress

    js_sheet = "katas/medium/gamma-window/solution.js"
    saved = read(checkout, js_sheet)
    write(checkout, js_sheet, BAD_JS)
    check(checkout, ["grade"], code=1, out_has=("solution.js", "dojo hint 03"))
    assert _last_round(checkout)["passed"] is False and _last_round(checkout)["lang"] == "js"
    check(checkout, ["grade", "--lang", "py"], out_lacks=("Solved",))
    assert _last_round(checkout)["lang"] == "py" and _last_round(checkout)["passed"] is True
    assert read(checkout, ".dojo/progress.json") == progress
    write(checkout, js_sheet, saved)


def _last_round(checkout: Path) -> dict:
    return json.loads(read(checkout, ".dojo/rounds.jsonl").splitlines()[-1])


def test_sheet_commands_record_only_a_single_submit(tmp_path: Path) -> None:
    checkout = make_checkout(tmp_path)
    py = "katas/easy/alpha-mark/solution.py"
    js = "katas/easy/alpha-mark/solution.js"
    ref_py = "katas/easy/alpha-mark/reference.py"
    ref_js = "katas/easy/alpha-mark/reference.js"
    good_py = read(checkout, py)
    good_js = read(checkout, js)
    good_ref_py = read(checkout, ref_py)
    good_ref_js = read(checkout, ref_js)

    check(checkout, ["test", "01"], out_has=("Say the cost.",), out_lacks=("Solved",))
    assert not (checkout / ".dojo" / "progress.json").exists()
    check(checkout, ["test", "01", "--lang", "js"], out_has=("Say the cost.",), out_lacks=("Solved",))
    check(checkout, ["submit", "01"], out_has=("Solved 01-alpha-mark.", "Say the cost."))
    stamp = load_json(checkout, ".dojo/progress.json")["01"]["solved_at"]
    assert "solves" not in load_json(checkout, ".dojo/progress.json")["01"]
    check(checkout, ["submit", "01", "--lang", "js"], out_has=("Solved 01-alpha-mark.",))
    js_stamp = load_json(checkout, ".dojo/progress.json")["01"]["solved_at_js"]
    frozen = read(checkout, ".dojo/progress.json")
    for args in (
        ["test"],
        ["test", "--lang", "js"],
        ["submit"],
        ["submit", "--lang", "js"],
        ["check"],
        ["check", "--lang", "js"],
    ):
        check(checkout, args)
    assert read(checkout, ".dojo/progress.json") == frozen

    write(checkout, py, BAD_PY)
    check(checkout, ["test", "01"], code=1, out_has=("solution.py", "dojo hint 01"))
    assert read(checkout, ".dojo/progress.json") == frozen
    check(checkout, ["submit", "01"], code=1)
    progress = load_json(checkout, ".dojo/progress.json")
    assert progress["01"]["passed"] is False and progress["01"]["solved_at"] == stamp
    assert progress["01"]["passed_js"] is True and progress["01"]["solved_at_js"] == js_stamp
    check(checkout, ["check", "01"])

    write(checkout, py, good_py)
    write(checkout, ref_py, BAD_PY)
    check(checkout, ["test", "01"])
    mismatch = check(checkout, ["submit", "01"], code=1)
    assert "disagrees with the reference" in mismatch.out + mismatch.err
    progress = load_json(checkout, ".dojo/progress.json")
    assert progress["01"]["passed"] is False and progress["01"]["solved_at"] == stamp
    check(checkout, ["check", "01"], code=1)
    write(checkout, ref_py, good_ref_py)

    write(checkout, js, BAD_JS)
    check(checkout, ["test", "01", "--lang", "js"], code=1, out_has=("solution.js",))
    assert load_json(checkout, ".dojo/progress.json")["01"]["passed_js"] is True
    check(checkout, ["submit", "01", "--lang", "js"], code=1)
    progress = load_json(checkout, ".dojo/progress.json")
    assert progress["01"]["passed_js"] is False and progress["01"]["solved_at_js"] == js_stamp
    check(checkout, ["check", "01", "--lang", "js"])

    write(checkout, js, good_js)
    write(checkout, ref_js, BAD_JS)
    check(checkout, ["test", "01", "--lang", "js"])
    mismatch = check(checkout, ["submit", "01", "--lang", "js"], code=1)
    assert "disagrees with the reference" in mismatch.out + mismatch.err
    progress = load_json(checkout, ".dojo/progress.json")
    assert progress["01"]["passed_js"] is False and progress["01"]["solved_at_js"] == js_stamp
    check(checkout, ["check", "01", "--lang", "js"], code=1)
    write(checkout, ref_js, good_ref_js)

    held = read(checkout, ".dojo/progress.json")
    write(checkout, "katas/easy/alpha-mine/solution.py", BAD_PY)
    check(checkout, ["submit"], code=1)
    check(checkout, ["test"], code=1)
    assert read(checkout, ".dojo/progress.json") == held


def test_python_runs_without_node(tmp_path: Path) -> None:
    checkout = make_checkout(tmp_path)
    env = {"PATH": str(Path(sys.prefix) / "bin")}
    check(checkout, ["test", "01"], env=env, out_has=("Say the cost.",))
    for args in (
        ["test", "01", "--lang", "js"],
        ["submit", "01", "--lang", "js"],
        ["check", "01", "--lang", "js"],
    ):
        check(checkout, args, code=1, env=env, err_has=("Node 20 or newer is required for --lang js.",))
    assert not (checkout / ".dojo" / "progress.json").exists()
    check(checkout, ["drill", "--untimed", "01"], env=env)
    check(checkout, ["grade", "--lang", "js"], code=1, env=env, err_has=("Node 20 or newer is required for --lang js.",))
    check(checkout, ["grade"], env=env, out_has=("Untimed round. Tests are the grade.",), out_lacks=("Solved",))
    progress_path = checkout / ".dojo" / "progress.json"
    assert not progress_path.exists() or "01" not in load_json(checkout, ".dojo/progress.json")


def test_invalid_input_exits(tmp_path: Path) -> None:
    checkout = make_checkout(tmp_path)
    check(checkout, [], code=2)
    check(checkout, ["race"], code=2, err_has=("invalid choice",))
    check(checkout, ["list", "--lang", "rust"], code=2, err_has=("invalid choice",))
    check(checkout, ["show"], code=2)
    check(checkout, ["clear"], code=2)
    check(checkout, ["redo"], code=2)
    check(checkout, ["reset"], code=2)
    check(checkout, ["attempts", "01", "second"], code=2)
    check(checkout, ["next", "--pattern"], code=2)
    check(checkout, ["grade"], code=1, out_has=("No drill is open.",))
    check(checkout, ["show", "missing"], code=1, err_has=("No single kata matches 'missing'.",))
    check(checkout, ["show", "alpha"], code=1, err_has=("No single kata matches 'alpha'.",))
    check(checkout, ["next", "--pattern", "nope"], code=1, out_has=("No kata has a pattern matching 'nope'.",))
    check(checkout, ["drill", "--pattern", "nope"], code=1, out_has=("No open kata matches that drill.",))
    check(checkout, ["attempts", "01", "4"], code=1, out_has=("No sheet 4 for 01-alpha-mark py.",))
    reset_help = check(checkout, ["reset", "--help"])
    assert "--lang" in reset_help.out
    assert "Python and JavaScript" in reset_help.out


def test_empty_catalog_exits(tmp_path: Path) -> None:
    checkout = tmp_path / "empty"
    shutil.copytree(ROOT / "dojo", checkout / "dojo", ignore=shutil.ignore_patterns("__pycache__", "*.pyc"))
    (checkout / "katas").mkdir()
    check(checkout, ["list"], code=1, err_has=("No katas found.",))


def test_existing_order_and_selectors_stay() -> None:
    katas = discover()
    expected = [f"{index:02d}" for index in range(1, 87)]
    by_id = {kata.id: kata for kata in katas}
    assert set(expected) <= set(by_id)
    ranked = [by_id[kata_id].order for kata_id in expected if by_id[kata_id].order is not None]
    assert ranked == sorted(ranked)
    phrase = resolve("01")
    assert phrase.slug == "phrase-palindrome"
    assert resolve("phrase-palindrome").id == "01"
    assert resolve("01-phrase-palindrome").id == "01"
    assert resolve("Phrase palindrome").id == "01"
    assert resolve("phrase").id == "01"
    assert phrase.path == ROOT / "katas" / "easy" / "phrase-palindrome"


def test_added_problem_does_not_renumber(tmp_path: Path) -> None:
    checkout = make_checkout(tmp_path)
    before = catalog_rows(checkout)
    assert before == [
        ["01", 100, "alpha-mark"],
        ["02", 200, "alpha-mine"],
        ["03", 300, "gamma-window"],
    ]
    assert catalog_rows(checkout) == before
    metas = {
        path.relative_to(checkout).as_posix(): path.read_bytes()
        for path in (checkout / "katas").rglob("meta.json")
    }
    save_json(
        checkout,
        "katas/easy/inserted-mark/meta.json",
        {
            "id": "04",
            "slug": "inserted-mark",
            "title": "Inserted mark",
            "pattern": "markers",
            "difficulty": "easy",
            "minutes": 10,
            "order": 150,
        },
    )
    after_metas = {
        path.relative_to(checkout).as_posix(): path.read_bytes()
        for path in (checkout / "katas").rglob("meta.json")
    }
    for name, content in metas.items():
        assert after_metas[name] == content
    assert catalog_rows(checkout) == [
        ["01", 100, "alpha-mark"],
        ["04", 150, "inserted-mark"],
        ["02", 200, "alpha-mine"],
        ["03", 300, "gamma-window"],
    ]
    listed = check(checkout, ["list"])
    ids = [line.split()[0] for line in listed.out.splitlines() if line[:1].isdigit()]
    assert ids == ["01", "04", "02", "03"]


def test_generated_catalog_is_not_native_discovery(tmp_path: Path) -> None:
    checkout = make_checkout(tmp_path)
    before_ids = catalog_rows(checkout)
    before_list = check(checkout, ["list"]).out
    sheets = sheet_bytes(checkout)
    write(
        checkout,
        "katas/catalog.json",
        json.dumps({"items": [{"id": "99-decoy", "order": 1}, {"id": "03"}, {"id": "02"}, {"id": "01"}]}),
    )
    write(checkout, "web/dist/catalog.json", '{"items":[{"id":"99-decoy"}]}\n')
    write(checkout, "web/src/generated.json", '{"items":[{"id":"99-decoy"}]}\n')
    write(
        checkout,
        "web/dist/katas/easy/decoy-mark/meta.json",
        json.dumps(
            {
                "id": "99",
                "slug": "decoy-mark",
                "title": "Decoy mark",
                "pattern": "markers",
                "difficulty": "easy",
                "minutes": 5,
                "order": 1,
            }
        ),
    )
    write(checkout, "web/dist/studio/board.json", '{"studio": true}\n')
    assert catalog_rows(checkout) == before_ids
    again = check(checkout, ["list"])
    assert again.out == before_list
    assert "99-decoy" not in again.out
    assert "decoy-mark" not in again.out
    assert sheet_bytes(checkout) == sheets


def _copy_ignore(directory: str, names: list[str]) -> set[str]:
    del directory
    blocked = {".git", ".venv", "node_modules", ".dojo", "__pycache__", ".pytest_cache"}
    return {name for name in names if name in blocked or name.endswith(".pyc")}


def _smoke(checkout: Path) -> list[tuple[int, str, str]]:
    return [(item.code, item.out, item.err) for item in (invoke(checkout, args) for args in (
        ["--help"],
        ["list"],
        ["patterns"],
        ["next"],
        ["show", "01"],
    ))]


def test_site_build_leaves_sheets_and_history(tmp_path: Path) -> None:
    package = ROOT / "web" / "package.json"
    if not package.is_file():
        pytest.skip("web/package.json is absent; generated-catalog discovery is covered separately")
    copy = tmp_path / "course"
    shutil.copytree(ROOT, copy, ignore=_copy_ignore, symlinks=True)
    write(copy, ".dojo/attempts/01-20261125T143954Z.py", "synthetic archive\n")
    write(
        copy,
        ".dojo/attempts.jsonl",
        json.dumps(
            {
                "kata": "01",
                "lang": "py",
                "at": "2026-11-25T14:39:54+00:00",
                "file": "01-20261125T143954Z.py",
                "passed": True,
            }
        )
        + "\n",
    )
    save_json(
        copy,
        ".dojo/progress.json",
        {"01": {"passed": True, "solves": 1, "solved_at": "2026-11-25T12:00:00+00:00"}},
    )
    sheets = hash_tree(copy / "katas")
    history = hash_tree(copy / ".dojo")
    smoke = _smoke(copy)
    assert [code for code, _out, _err in smoke] == [0, 0, 0, 0, 0]
    assert any(str(copy) in out for _code, out, _err in smoke)
    rows = catalog_rows(copy)
    # The CLI job must not npm install. Link an existing toolchain into the
    # copy when it is already present. Without one, the catalog step can fail
    # and still must not rewrite sheets or history.
    source_modules = ROOT / "web" / "node_modules"
    frontend = (source_modules / "vite").is_dir() and (source_modules / "typescript").is_dir()
    if frontend:
        (copy / "web" / "node_modules").symlink_to(source_modules, target_is_directory=True)
    built = subprocess.run(
        [sys.executable, "web/scripts/build_catalog.py"],
        cwd=copy,
        text=True,
        encoding="utf-8",
        capture_output=True,
        check=False,
        timeout=120,
    )
    if frontend:
        npm = subprocess.run(
            ["npm", "--prefix", "web", "run", "build"],
            cwd=copy,
            text=True,
            encoding="utf-8",
            capture_output=True,
            check=False,
            timeout=180,
        )
        assert npm.returncode == 0, npm.stderr[-2000:]
    assert hash_tree(copy / "katas") == sheets, built.stderr[-2000:]
    assert hash_tree(copy / ".dojo") == history
    assert _smoke(copy) == smoke
    assert catalog_rows(copy) == rows
    write(copy, "web/dist/catalog.json", '{"items":[{"id":"99-decoy"}]}\n')
    write(copy, "web/dist/studio/board.json", '{"studio": true}\n')
    write(copy, "katas/catalog.json", '{"items":[{"id":"99-decoy"}]}\n')
    kept = hash_tree(copy / "katas")
    assert kept.keys() - sheets.keys() == {"catalog.json"}
    for name, digest in sheets.items():
        assert kept[name] == digest
    assert hash_tree(copy / ".dojo") == history
    listed = invoke(copy, ["list"])
    assert listed.code == 0
    assert "99-decoy" not in listed.out
    assert _smoke(copy) == smoke
    assert catalog_rows(copy) == rows
