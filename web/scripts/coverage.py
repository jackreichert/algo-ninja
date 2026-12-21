"""Compare one language at a time and reject a private build artifact.

Native rows are the source of truth for that language. Log text and example
runs are not suite results. Discovery ids are compared to the display index
separately from test ids.
"""

from __future__ import annotations

import json
import os
import subprocess
import sys
from pathlib import Path
from xml.etree import ElementTree

SCRIPTS = Path(__file__).resolve().parent
REPORTER = SCRIPTS / "parity-reporter.mjs"
MARKER = "PRIVATE_FIXTURE_DATA"
ALLOWED_PUBLIC = ("art/torii.svg", "art/mountains.svg")
PRIVATE_NAMES = (
    "reference.py",
    "reference.js",
    "hints.md",
    "walkthrough.md",
    "lesson.md",
    "solution.py",
    "solution.js",
)
LANGUAGES = ("js", "py")


def compare_language(expected: list[dict], actual: list[dict]) -> list[str]:
    """Return faults for one language. Empty means the rows agree."""
    if not expected or not actual:
        return ["empty inventory"]
    faults: list[str] = []

    def index(rows: list[dict]) -> dict[str, dict]:
        found: dict[str, dict] = {}
        for row in rows:
            ident = str(row["id"])
            if ident in found:
                faults.append(f"duplicate id {ident}")
                continue
            found[ident] = row
            if row.get("skipped"):
                faults.append(f"skipped test {ident}")
        return found

    left = index(expected)
    right = index(actual)
    for ident, row in left.items():
        other = right.get(ident)
        if other is None:
            faults.append(f"removed test {ident}")
            continue
        if row.get("skipped") or other.get("skipped"):
            continue
        if bool(other["passed"]) != bool(row["passed"]):
            faults.append(f"inverted assertion {ident}")
    for ident in right:
        if ident not in left:
            faults.append(f"unexpected test {ident}")
    return faults


def compare_catalog(katas, native: dict, reported: dict) -> list[str]:
    """Compare each kata's languages to that language's own native rows.

    ``native`` and ``reported`` are keyed by ``(kata id, language)``.
    A missing language is a missing pair, not a comparison with the other language.
    """
    if not katas or _row_count(native) == 0 or _row_count(reported) == 0:
        return ["empty inventory"]
    faults: list[str] = []
    seen: set[str] = set()
    for kata in katas:
        if kata.id in seen:
            faults.append(f"duplicate id {kata.id}")
            continue
        seen.add(kata.id)
        for lang in LANGUAGES:
            key = (kata.id, lang)
            if key not in native or key not in reported:
                faults.append(f"missing pair {kata.id} {lang}")
                continue
            for fault in compare_language(native[key], reported[key]):
                faults.append(f"{kata.id} {lang}: {fault}")
    return faults


def suite_status(kind: str, rows: list[dict], logs: list[str] | None = None) -> str:
    """Return Passed, Failed, invalid, or ignored.

    ``logs`` is captured output. It is not read as a verdict, so a line that
    says Passed cannot pass the suite. Example runs never pass it either.
    """
    if kind != "suite":
        return "ignored"
    if not rows or any(row.get("skipped") for row in rows):
        return "invalid"
    if len({row["id"] for row in rows}) != len(rows):
        return "invalid"
    if all(row["passed"] for row in rows):
        return "Passed"
    return "Failed"


def check_display(native: list[dict], text: str) -> list[str]:
    """Compare discovery identity to the versioned display index."""
    if not native or not text.strip():
        return ["empty inventory"]
    faults: list[str] = []
    if MARKER in text:
        faults.append(f"private marker {MARKER}")
    for name in PRIVATE_NAMES:
        if name in text:
            faults.append(f"private file {name}")
    try:
        data = json.loads(text)
    except json.JSONDecodeError:
        return faults + ["display index version"]
    if data.get("version") != 1:
        faults.append("display index version")
    buckets = data.get("buckets")
    names = [bucket.get("difficulty") for bucket in buckets] if isinstance(buckets, list) else []
    if names != ["easy", "medium", "hard", "very-hard"]:
        return faults + ["display buckets"]
    items: list[dict] = []
    seen: set[str] = set()
    for bucket in buckets:
        for item in bucket.get("items", []):
            if set(item) != {"id", "slug", "title", "minutes"}:
                faults.append(f"display field {item.get('id', 'unknown')}")
            ident = item.get("id")
            if ident in seen:
                faults.append(f"duplicate id {ident}")
            seen.add(ident)
            items.append(item)
    by_id = {item.get("id"): item for item in items}
    native_ids = {kata["id"] for kata in native}
    for kata in native:
        item = by_id.get(kata["id"])
        if item is None or item.get("slug") != kata.get("slug"):
            faults.append(f"missing display {kata['id']}")
            continue
        for field in ("title", "minutes"):
            if field in kata and item.get(field) != kata[field]:
                faults.append(f"missing display {kata['id']}")
    for item in items:
        if item.get("id") not in native_ids:
            faults.append(f"unexpected id {item.get('id')}")
    return faults


def scan_artifact(root: Path) -> list[str]:
    """Fail on a private file, a private marker, or an unexpected art file.

    ``art/torii.svg`` and ``art/mountains.svg`` are the public allowlist.
    Their names are not leaks. A marker inside one of them still is.
    """
    files = [path for path in root.rglob("*") if path.is_file()] if root.is_dir() else []
    if not files:
        return ["empty inventory"]
    faults: list[str] = []
    allowed = set(ALLOWED_PUBLIC)
    for path in files:
        rel = path.relative_to(root).as_posix()
        if rel.startswith("art/") and rel not in allowed:
            faults.append(f"unexpected public file {rel}")
        if path.name in PRIVATE_NAMES:
            faults.append(f"private file {rel}")
        text = path.read_bytes().decode("utf-8", "ignore")
        if MARKER in text:
            faults.append(f"private marker {MARKER} in {rel}")
    return faults


def python_run(root: Path) -> tuple[list[dict], str, int]:
    """Run pytest for ``katas`` under ``root``. Return rows, output, and the code."""
    env = _native_env()
    collected = _python_collected(root, env)
    report = root / "results.xml"
    result = _run(
        [sys.executable, "-m", "pytest", "-q", "-s", "--tb=no", f"--junitxml={report.name}",
         "-o", "addopts=", "-o", "testpaths=", "katas"],
        root, env,
    )
    output = result.stdout + result.stderr
    if not report.is_file():
        if result.returncode == 5:
            return [], output, result.returncode
        raise RuntimeError(result.stderr.strip() or "Python inventory produced no results")
    rows = []
    seen: set[str] = set()
    for case in ElementTree.parse(report).iter("testcase"):
        name = case.get("name") or ""
        skipped = case.find("skipped") is not None
        errored = case.find("error") is not None
        rows.append({
            "id": name,
            "passed": not skipped and not errored and case.find("failure") is None,
            "skipped": skipped,
        })
        seen.add(name)
    for name in collected:
        if name not in seen:
            rows.append({"id": name, "passed": False, "skipped": False})
    return rows, output, result.returncode


def javascript_run(root: Path, paths: list[str]) -> tuple[list[dict], str, int]:
    """Run Node's test runner. Reporter output stays out of the test stdout."""
    env = _native_env()
    destination = root / "js-results.jsonl"
    result = _run(
        ["node", "--test", f"--test-reporter={REPORTER}",
         f"--test-reporter-destination={destination}", *paths],
        root, env,
    )
    output = result.stdout + result.stderr
    if not destination.is_file():
        return [], output, result.returncode
    rows = []
    for line in destination.read_text(encoding="utf-8").splitlines():
        if not line.startswith("{"):
            continue
        row = json.loads(line)
        rows.append({
            "id": row["name"],
            "passed": bool(row["passed"]),
            "skipped": bool(row["skipped"]),
        })
    return rows, output, result.returncode


def _row_count(table: dict) -> int:
    return sum(len(rows) for rows in table.values())


def _native_env() -> dict[str, str]:
    env = os.environ.copy()
    for key in ("DOJO_REFERENCE", "DOJO_SUBMIT", "PYTEST_ADDOPTS"):
        env.pop(key, None)
    env["PYTEST_DISABLE_PLUGIN_AUTOLOAD"] = "1"
    env["PYTHONDONTWRITEBYTECODE"] = "1"
    return env


def _run(command: list[str], root: Path, env: dict[str, str]) -> subprocess.CompletedProcess[str]:
    return subprocess.run(
        command, cwd=root, env=env, capture_output=True, text=True, timeout=30, check=False,
    )


def _python_collected(root: Path, env: dict[str, str]) -> list[str]:
    result = _run(
        [sys.executable, "-m", "pytest", "--collect-only", "-q",
         "-o", "addopts=", "-o", "testpaths=", "katas"],
        root, env,
    )
    if result.returncode not in (0, 5):
        raise RuntimeError(result.stderr.strip() or result.stdout.strip() or "Python collection failed")
    names = []
    for line in result.stdout.splitlines():
        if line.startswith("katas/") and "::" in line:
            names.append(line.split("::", 1)[1])
    return names


def main(argv: list[str]) -> int:
    if len(argv) == 3 and argv[1] == "--artifact":
        faults = scan_artifact(Path(argv[2]))
    elif len(argv) == 3 and argv[1] == "--display":
        path = Path(argv[2])
        if not path.is_file():
            print("missing display index", file=sys.stderr)
            return 1
        native = json.loads(sys.stdin.read() or "[]")
        faults = check_display(native, path.read_text(encoding="utf-8"))
    else:
        print("usage: coverage.py --artifact DIR | --display FILE", file=sys.stderr)
        return 2
    if faults:
        print("\n".join(faults), file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
