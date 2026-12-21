"""Check a kata contribution without moving or rewriting the catalog.

Metadata goes through ``catalog.validate``. Later checks name the kata file
and the field. The active layout is ``katas/<difficulty>/<slug>/``. This
module never migrates a folder, publishes the site, or reads credentials.
"""

from __future__ import annotations

import argparse
import json
import re
import subprocess
import sys
import tempfile
from pathlib import Path

from dojo.catalog import DIFFICULTIES, KATAS, REQUIRED, ROOT, Kata, validate
from dojo.practice import split_hints

_SCRIPTS = ROOT / "web" / "scripts"
if str(_SCRIPTS) not in sys.path:
    sys.path.insert(0, str(_SCRIPTS))

from js_catalog import js_ids, js_suites
from py_catalog import py_ids

LANGUAGE_FILES = ("solution.js", "stub.js", "reference.js", "test_kata.js")
LINKED = ("prompt.md", "hints.md", "walkthrough.md", "lesson.md")
SHEETS = (
    ("py", "stub.py", "solution.py", "raise NotImplementedError"),
    ("js", "stub.js", "solution.js", 'throw new Error("Not implemented")'),
)
WALK_SECTIONS = (
    "## 1. The problem and the gotchas",
    "## 2. The solutions",
    "## 3. The code",
    "## Follow-ups",
)
LESSON_SECTIONS = (
    "## What it is",
    "## Why it matters",
    "## How it is used",
    "## On this kata",
    "## Check",
)
LESSON_BANNERS = (
    "This lesson explains the idea. It does not show the moves that pass the tests.",
    "This lesson gives away the answer. It names the move that solves the kata.",
)
_FENCE = re.compile(r"```.*?```", re.DOTALL)
_LINK = re.compile(r"!?\[[^\]]*\]\(\s*<?([^)\s>]+)>?")
_REF = re.compile(r"[A-Za-z0-9._/-]+\Z")


def check(catalog: Path, base: Path | None = None) -> list[str]:
    """Return diagnostics for a catalog root. Does not create or edit files."""
    faults: list[str] = []
    head, head_error = _load(catalog)
    if head_error:
        faults.append(head_error)
    if base is not None:
        before, base_error = _load(base)
        if base_error:
            faults.append(base_error)
        elif head is not None and before is not None:
            faults.extend(_id_changes(base, before, catalog, head))
    javascript: list[tuple[str, str]] = []
    for folder in _folders(catalog):
        faults.extend(_folder_faults(catalog, folder, javascript))
    faults.extend(_javascript_faults(javascript))
    return faults


def main(argv: list[str] | None = None) -> int:
    """Print diagnostics and return 0 when the catalog passes."""
    parser = argparse.ArgumentParser(description="Check kata contributions. Does not modify files.")
    parser.add_argument("catalog", nargs="?", type=Path, default=KATAS)
    parser.add_argument("--base", type=Path, help="Catalog root of the base branch")
    parser.add_argument("--base-ref", help="Git ref whose katas/ tree is the base catalog")
    args = parser.parse_args(argv)
    if args.base is not None and args.base_ref is not None:
        print("pass only one of --base and --base-ref", file=sys.stderr)
        return 2
    if args.base_ref is not None:
        if not _safe_ref(args.base_ref):
            print(f"unsupported base ref {args.base_ref!r}", file=sys.stderr)
            return 2
        with tempfile.TemporaryDirectory(prefix="dojo-base-") as tmp:
            try:
                base = _extract_ref(args.base_ref, Path(tmp))
            except subprocess.CalledProcessError as error:
                detail = (error.stderr or b"").decode() or f"cannot read {args.base_ref}"
                print(detail.strip(), file=sys.stderr)
                return 2
            return _emit(check(args.catalog, base))
    return _emit(check(args.catalog, args.base))


def _emit(faults: list[str]) -> int:
    for fault in faults:
        print(fault)
    return 1 if faults else 0


def _load(catalog: Path) -> tuple[list[Kata] | None, str | None]:
    try:
        return validate(catalog), None
    except ValueError as error:
        return None, _normalize(catalog, str(error))


def _normalize(catalog: Path, message: str) -> str:
    text = message
    for prefix in (str(catalog.resolve()), str(catalog)):
        text = text.replace(prefix + "/", "katas/")
    return text


def _id_changes(
    base_root: Path,
    before: list[Kata],
    head_root: Path,
    after: list[Kata],
) -> list[str]:
    before_paths = {_relative(base_root, kata.path): kata for kata in before}
    after_paths = {_relative(head_root, kata.path): kata for kata in after}
    after_ids = {kata.id for kata in after}
    faults = []
    for relative, kata in before_paths.items():
        meta = f"katas/{relative}/meta.json"
        other = after_paths.get(relative)
        if other is None:
            if kata.id not in after_ids:
                faults.append(f"{meta}: id: removed {kata.id!r}")
            continue
        if other.id != kata.id:
            faults.append(f"{meta}: id: changed from {kata.id!r} to {other.id!r}")
    return faults


def _folders(catalog: Path) -> list[Path]:
    found = []
    for difficulty in DIFFICULTIES:
        bucket = catalog / difficulty
        if not bucket.is_dir():
            continue
        children = [
            child
            for child in bucket.iterdir()
            if child.is_dir() and not child.name.startswith(".")
        ]
        found.extend(sorted(children, key=lambda path: path.name))
    return found


def _folder_faults(
    catalog: Path,
    folder: Path,
    javascript: list[tuple[str, str]],
) -> list[str]:
    faults = []
    for name in (*REQUIRED, *LANGUAGE_FILES):
        if not (folder / name).is_file():
            faults.append(f"{_display(catalog, folder, name)}: file: missing")
    faults.extend(_sheets(catalog, folder))
    faults.extend(_prompt(catalog, folder))
    faults.extend(_hints(catalog, folder))
    faults.extend(_walkthrough(catalog, folder))
    faults.extend(_lesson(catalog, folder))
    for name in LINKED:
        faults.extend(_links(catalog, folder, name))
    python = folder / "test_kata.py"
    if python.is_file():
        faults.extend(_python_fault(_display(catalog, folder, python.name), _read(python)))
    script = folder / "test_kata.js"
    if script.is_file():
        javascript.append((_display(catalog, folder, script.name), _read(script)))
    return faults


def _sheets(catalog: Path, folder: Path) -> list[str]:
    faults = []
    for _lang, stub_name, sheet_name, marker in SHEETS:
        stub = folder / stub_name
        sheet = folder / sheet_name
        if not stub.is_file() or not sheet.is_file():
            continue
        stub_text = _read(stub)
        sheet_text = _read(sheet)
        if marker not in stub_text:
            faults.append(f"{_display(catalog, folder, stub_name)}: stub: missing {marker}")
        if sheet_text != stub_text or marker not in sheet_text:
            faults.append(f"{_display(catalog, folder, sheet_name)}: worksheet: not blank")
    return faults


def _prompt(catalog: Path, folder: Path) -> list[str]:
    path = folder / "prompt.md"
    if not path.is_file():
        return []
    text = _read(path)
    display = _display(catalog, folder, path.name)
    faults = []
    title = _title(folder)
    if title is not None and title not in text:
        faults.append(f"{display}: title: missing {title!r}")
    if "```javascript" not in text:
        faults.append(f"{display}: contract: missing javascript example")
    if "solution.js" not in text:
        faults.append(f"{display}: contract: missing solution.js")
    return faults


def _hints(catalog: Path, folder: Path) -> list[str]:
    path = folder / "hints.md"
    if not path.is_file():
        return []
    text = _read(path)
    display = _display(catalog, folder, path.name)
    if "```" in text:
        return [f"{display}: hints: code fence"]
    try:
        split_hints(text)
    except ValueError as error:
        return [f"{display}: hints: {error}"]
    return []


def _lesson(catalog: Path, folder: Path) -> list[str]:
    path = folder / "lesson.md"
    if not path.is_file():
        return []
    text = _read(path)
    display = _display(catalog, folder, path.name)
    faults = []
    title = _title(folder)
    if title is not None and not text.startswith(f"# Lesson: {title}\n"):
        faults.append(f"{display}: title: expected '# Lesson: {title}'")
    head = text[:600]
    present = [banner for banner in LESSON_BANNERS if banner in head]
    if len(present) != 1:
        faults.append(f"{display}: banner: expected one idea or answer line")
    positions = []
    for heading in LESSON_SECTIONS:
        found = text.find("\n" + heading + "\n")
        if found < 0:
            faults.append(f"{display}: section: missing {heading}")
        positions.append(found)
    if positions and all(found >= 0 for found in positions) and positions != sorted(positions):
        faults.append(f"{display}: section: out of order")
    check_at = text.rfind("\n## Check\n")
    if check_at >= 0 and "?" not in text[check_at:]:
        faults.append(f"{display}: check: missing a question")
    for fence in ("```python", "```javascript", "```js", "```py"):
        if fence in text:
            faults.append(f"{display}: code: lesson keeps the sheet closed")
            break
    return faults


def _walkthrough(catalog: Path, folder: Path) -> list[str]:
    path = folder / "walkthrough.md"
    if not path.is_file():
        return []
    text = _read(path)
    display = _display(catalog, folder, path.name)
    faults = []
    if "Walkthrough" not in text[:40]:
        faults.append(f"{display}: section: missing Walkthrough heading")
    for heading in WALK_SECTIONS:
        if heading not in text:
            faults.append(f"{display}: section: missing {heading}")
    return faults


def _links(catalog: Path, folder: Path, filename: str) -> list[str]:
    path = folder / filename
    if not path.is_file():
        return []
    display = _display(catalog, folder, filename)
    prose = _FENCE.sub("", _read(path))
    allowed = _link_root(catalog)
    faults = []
    for match in _LINK.finditer(prose):
        target = match.group(1).strip()
        if _skips_link(target):
            continue
        local = target.split("#", 1)[0].split("?", 1)[0]
        if not local or local.startswith("/"):
            faults.append(f"{display}: link: broken {target}")
            continue
        resolved = (path.parent / local).resolve()
        try:
            resolved.relative_to(allowed)
        except ValueError:
            faults.append(f"{display}: link: broken {target}")
            continue
        if not resolved.is_file():
            faults.append(f"{display}: link: broken {target}")
    return faults


def _python_fault(display: str, source: str) -> list[str]:
    try:
        py_ids(source)
    except ValueError as error:
        message = str(error)
        if message == "No Python tests found":
            return [f"{display}: tests: no tests discovered"]
        return [f"{display}: adapter: {message}"]
    except SyntaxError as error:
        return [f"{display}: adapter: {error.msg} on line {error.lineno}"]
    return []


def _javascript_faults(pairs: list[tuple[str, str]]) -> list[str]:
    if not pairs:
        return []
    if not (_SCRIPTS.parent / "node_modules" / "vite").is_dir():
        return [
            "web/scripts/js_catalog.mjs: adapter: install browser dependencies with npm --prefix web ci"
        ]
    try:
        js_suites({display: source for display, source in pairs})
    except ValueError:
        faults: list[str] = []
        for display, source in pairs:
            faults.extend(_one_javascript(display, source))
        return faults
    return []


def _one_javascript(display: str, source: str) -> list[str]:
    try:
        js_ids(source)
    except ValueError as error:
        message = str(error)
        if message.startswith("suite: "):
            message = message[len("suite: ") :]
        if "Missing or duplicate JavaScript tests" in message and "test(" not in source:
            return [f"{display}: tests: no tests discovered"]
        return [f"{display}: adapter: {message}"]
    return []


def _title(folder: Path) -> str | None:
    meta_path = folder / "meta.json"
    if not meta_path.is_file():
        return None
    try:
        loaded = json.loads(_read(meta_path))
    except json.JSONDecodeError:
        return None
    if not isinstance(loaded, dict):
        return None
    title = loaded.get("title")
    return title if isinstance(title, str) else None


def _display(catalog: Path, folder: Path, name: str) -> str:
    relative = (folder / name).resolve().relative_to(catalog.resolve()).as_posix()
    return f"katas/{relative}"


def _relative(catalog: Path, folder: Path) -> str:
    return folder.resolve().relative_to(catalog.resolve()).as_posix()


def _link_root(catalog: Path) -> Path:
    parent = catalog.resolve().parent
    if (parent / "lessons").is_dir() and (parent / "dojo").is_dir():
        return parent
    return catalog.resolve()


def _skips_link(target: str) -> bool:
    return (
        not target
        or target.startswith("#")
        or target.startswith(("http://", "https://", "mailto:", "//"))
    )


def _read(path: Path) -> str:
    return path.read_text(encoding="utf-8")


def _safe_ref(ref: str) -> bool:
    return bool(_REF.fullmatch(ref)) and not ref.startswith("-") and ".." not in ref.split("/")


def _extract_ref(ref: str, dest: Path) -> Path:
    archive = subprocess.run(
        ["git", "archive", "--format=tar", ref, "katas"],
        cwd=ROOT,
        check=True,
        capture_output=True,
    )
    subprocess.run(["tar", "-x", "-C", str(dest)], input=archive.stdout, check=True)
    extracted = dest / "katas"
    if not extracted.is_dir():
        raise subprocess.CalledProcessError(1, "git archive", stderr=b"base ref has no katas tree")
    return extracted


if __name__ == "__main__":
    raise SystemExit(main())
