"""Small parity faults. Temporary copies only; the tracked course stays untouched."""

from __future__ import annotations

import json
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "web" / "scripts"))
sys.path.insert(0, str(ROOT))

from build_catalog import MARKER, assemble, publish
from coverage import (
    ALLOWED_PUBLIC,
    compare_catalog,
    compare_language,
    check_display,
    javascript_run,
    python_run,
    scan_artifact,
    suite_status,
)
from dojo.catalog import Kata, validate
from dojo.catalog_export import export_catalog

PUBLIC = ROOT / "web" / "public"
PY_TESTS = """\
def test_first():
    assert True

def test_second():
    assert True
"""
JS_TESTS = """\
import { test } from "node:test";
import assert from "node:assert/strict";

test("first", () => {
  assert.equal(1, 1);
});
test("second", () => {
  assert.equal(2, 2);
});
"""
JS_ADAPTER = """\
import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { loadKata } from "../../../dojo/load_kata.js";
const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { add } = await loadKata(kataDir);
test("adds", () => {
  assert.equal(add(1, 1), 2);
});
"""


def _python_tree(root: Path, source: str) -> Path:
    folder = root / "katas" / "easy" / "sample"
    folder.mkdir(parents=True)
    (folder / "test_kata.py").write_text(source, encoding="utf-8")
    return root


def _write_js(root: Path, source: str) -> Path:
    root.mkdir(parents=True)
    path = root / "suite.mjs"
    path.write_text(source, encoding="utf-8")
    return path


def _sample() -> Kata:
    return Kata(
        id="open-sample",
        slug="open-sample",
        title="Open sample",
        pattern="arrays",
        difficulty="easy",
        minutes=12,
        path=Path("."),
        order=400,
    )


def _paired():
    kata = _sample()
    native = {
        ("open-sample", "js"): [{"id": "first", "passed": True}],
        ("open-sample", "py"): [{"id": "test_first", "passed": True}],
    }
    return kata, native, {key: list(rows) for key, rows in native.items()}


def test_removed_test_is_named_for_each_language(tmp_path):
    base = _python_tree(tmp_path / "py-base", PY_TESTS)
    original = (base / "katas" / "easy" / "sample" / "test_kata.py").read_text(encoding="utf-8")
    baseline, _, _ = python_run(base)
    copied = tmp_path / "py-copy"
    shutil.copytree(base, copied)
    target = copied / "katas" / "easy" / "sample" / "test_kata.py"
    target.write_text("def test_first():\n    assert True\n", encoding="utf-8")
    mutated, _, _ = python_run(copied)
    assert compare_language(baseline, mutated) == ["removed test test_second"]
    assert (base / "katas" / "easy" / "sample" / "test_kata.py").read_text(encoding="utf-8") == original

    js_base = tmp_path / "js-base"
    js_path = _write_js(js_base, JS_TESTS)
    js_original = js_path.read_text(encoding="utf-8")
    js_baseline, _, _ = javascript_run(js_base, [js_path.name])
    js_copy = tmp_path / "js-copy"
    shutil.copytree(js_base, js_copy)
    (js_copy / "suite.mjs").write_text(
        JS_TESTS.replace('test("second", () => {\n  assert.equal(2, 2);\n});\n', ""),
        encoding="utf-8",
    )
    js_mutated, _, _ = javascript_run(js_copy, ["suite.mjs"])
    assert compare_language(js_baseline, js_mutated) == ["removed test second"]
    assert js_path.read_text(encoding="utf-8") == js_original
    assert not (ROOT / "katas" / "easy" / "sample").exists()


def test_inverted_assertion_is_named_for_each_language(tmp_path):
    base = _python_tree(tmp_path / "py-base", PY_TESTS)
    baseline, _, _ = python_run(base)
    copied = tmp_path / "py-copy"
    shutil.copytree(base, copied)
    target = copied / "katas" / "easy" / "sample" / "test_kata.py"
    target.write_text(PY_TESTS.replace("def test_second():\n    assert True\n",
                                       "def test_second():\n    assert False\n"), encoding="utf-8")
    mutated, _, code = python_run(copied)
    assert code != 0
    assert compare_language(baseline, mutated) == ["inverted assertion test_second"]

    js_base = tmp_path / "js-base"
    _write_js(js_base, JS_TESTS)
    js_baseline, _, _ = javascript_run(js_base, ["suite.mjs"])
    js_copy = tmp_path / "js-copy"
    shutil.copytree(js_base, js_copy)
    (js_copy / "suite.mjs").write_text(
        JS_TESTS.replace("assert.equal(1, 1)", "assert.equal(1, 0)", 1),
        encoding="utf-8",
    )
    js_mutated, _, js_code = javascript_run(js_copy, ["suite.mjs"])
    assert js_code != 0
    assert compare_language(js_baseline, js_mutated) == ["inverted assertion first"]


def test_private_marker_in_an_artifact_copy_is_named(tmp_path):
    clean = tmp_path / "clean"
    for name in ALLOWED_PUBLIC:
        dest = clean / name
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(PUBLIC / name, dest)
    (clean / "assets").mkdir(parents=True)
    (clean / "assets" / "index.js").write_text("export const ready = true;\n", encoding="utf-8")
    (clean / "catalog.json").write_text('{"version": 1}\n', encoding="utf-8")
    assert scan_artifact(clean) == []

    leaked = tmp_path / "leaked"
    shutil.copytree(clean, leaked)
    (leaked / "assets" / "index.js").write_text(f"const hidden = {MARKER!r};\n", encoding="utf-8")
    assert scan_artifact(leaked) == [f"private marker {MARKER} in assets/index.js"]
    assert scan_artifact(clean) == []

    named = tmp_path / "named"
    shutil.copytree(clean, named)
    (named / "reference.py").write_text(MARKER + "\n", encoding="utf-8")
    faults = scan_artifact(named)
    assert "private file reference.py" in faults
    assert any(fault.startswith(f"private marker {MARKER} in reference.py") for fault in faults)


def test_allowlisted_art_is_not_a_leak(tmp_path):
    root = tmp_path / "art"
    for name in ALLOWED_PUBLIC:
        dest = root / name
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(PUBLIC / name, dest)
    assert scan_artifact(root) == []
    extra = root / "art" / "secret.svg"
    extra.write_text("<svg></svg>\n", encoding="utf-8")
    assert scan_artifact(root) == ["unexpected public file art/secret.svg"]


def test_missing_pair_skipped_duplicate_and_empty_inventory(tmp_path):
    kata, native, reported = _paired()
    assert compare_catalog([kata], native, reported) == []
    js_only = {("open-sample", "js"): reported[("open-sample", "js")]}
    assert compare_catalog([kata], native, js_only) == ["missing pair open-sample py"]
    assert "duplicate id open-sample" in compare_catalog([kata, kata], native, reported)
    assert compare_catalog([], {}, {}) == ["empty inventory"]
    assert compare_language([], []) == ["empty inventory"]

    swapped = {
        ("open-sample", "js"): native[("open-sample", "py")],
        ("open-sample", "py"): native[("open-sample", "js")],
    }
    crossed = compare_catalog([kata], native, swapped)
    assert "open-sample js: removed test first" in crossed
    assert "open-sample py: removed test test_first" in crossed

    skipped = _python_tree(tmp_path / "skip", """\
def test_kept():
    assert True

def test_hidden():
    import pytest
    pytest.skip("hidden")
""")
    rows, _, code = python_run(skipped)
    assert code == 0
    faults = compare_language(
        [{"id": "test_kept", "passed": True}, {"id": "test_hidden", "passed": True}],
        rows,
    )
    assert "skipped test test_hidden" in faults
    assert suite_status("suite", rows) != "Passed"

    duplicate = _write_js(tmp_path / "duplicate", """\
import { test } from "node:test";
test("same", () => {});
test("same", () => {});
""")
    dup_rows, _, dup_code = javascript_run(duplicate.parent, [duplicate.name])
    assert dup_code == 0
    assert "duplicate id same" in compare_language([{"id": "same", "passed": True}], dup_rows)
    assert suite_status("suite", dup_rows) == "invalid"

    empty = _python_tree(tmp_path / "empty", "def helper():\n    return 1\n")
    empty_rows, _, empty_code = python_run(empty)
    assert empty_code != 0
    assert empty_rows == []
    assert compare_language(empty_rows, empty_rows) == ["empty inventory"]
    assert suite_status("suite", empty_rows) != "Passed"


def test_logging_and_example_runs_cannot_pass(tmp_path):
    base = _python_tree(tmp_path / "py", """\
def test_sum():
    print("Passed")
    assert False
""")
    rows, output, code = python_run(base)
    assert code != 0
    assert "Passed" in output
    assert rows[0]["passed"] is False
    assert suite_status("suite", rows, output.splitlines()) == "Failed"

    js = _write_js(tmp_path / "js", """\
import { writeFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";
writeFileSync(new URL("./sheet.log", import.meta.url), "Passed\\n");
console.log("Passed");
test("sum", () => {
  assert.equal(1, 0);
});
""")
    js_rows, js_output, js_code = javascript_run(js.parent, [js.name])
    log = (js.parent / "sheet.log").read_text(encoding="utf-8")
    assert js_code != 0
    assert log == "Passed\n"
    assert js_rows == [{"id": "sum", "passed": False, "skipped": False}]
    assert suite_status("suite", js_rows, [log, js_output, "Passed"]) == "Failed"

    script = tmp_path / "example.py"
    script.write_text('print("Passed")\n', encoding="utf-8")
    result = subprocess.run([sys.executable, str(script)], capture_output=True, text=True, check=False)
    logs = result.stdout.splitlines()
    assert logs == ["Passed"]
    assert suite_status("example", [{"id": "demo", "passed": True}], logs) == "ignored"
    assert suite_status("log", [], logs) == "ignored"


def test_slug_id_appears_in_discovery_and_the_display_index(tmp_path):
    root = tmp_path / "katas"
    folder = root / "easy" / "open-sample"
    folder.mkdir(parents=True)
    (folder / "meta.json").write_text(json.dumps({
        "id": "open-sample",
        "slug": "open-sample",
        "title": "Open sample",
        "pattern": "arrays",
        "difficulty": "easy",
        "minutes": 12,
        "order": 400,
    }), encoding="utf-8")
    (folder / "prompt.md").write_text(
        "# Open sample\n\nDecide whether the sample is open.\n\n"
        "Edit `solution.py` or `solution.js`.\n",
        encoding="utf-8",
    )
    (folder / "stub.js").write_text("export function add(a, b) {\n  return a + b;\n}\n", encoding="utf-8")
    (folder / "stub.py").write_text("def add(a, b):\n    return a + b\n", encoding="utf-8")
    (folder / "test_kata.py").write_text("def test_adds():\n    assert True\n", encoding="utf-8")
    (folder / "test_kata.js").write_text(JS_ADAPTER, encoding="utf-8")
    for name in ("reference.py", "reference.js", "hints.md", "walkthrough.md", "lesson.md", "solution.py", "solution.js"):
        (folder / name).write_text(f"{MARKER} {name}\n", encoding="utf-8")
    private = folder / "fixtures"
    private.mkdir()
    (private / "hidden.json").write_text(MARKER, encoding="utf-8")

    found = validate(root)
    assert [(kata.id, kata.slug, kata.key) for kata in found] == [
        ("open-sample", "open-sample", "open-sample")
    ]
    payload, display = assemble(found)
    native = [{"id": "open-sample", "slug": "open-sample", "title": "Open sample", "minutes": 12}]
    assert check_display(native, display) == []
    assert json.loads(display)["buckets"][0]["items"] == native
    runner = json.loads(payload)
    assert runner[0]["id"] == "open-sample"
    assert runner[0]["py"]["ids"] == ["test_adds"]
    assert json.loads(runner[0]["js"]["tests"])["names"] == ["adds"]
    assert MARKER not in payload
    assert MARKER not in display
    display_path = tmp_path / "catalog.json"
    publish(found, tmp_path / "generated.json", display_path)
    assert display_path.read_text(encoding="utf-8") == export_catalog(found)
    assert not (ROOT / "katas" / "easy" / "open-sample").exists()
    assert not (ROOT / "catalog.json").exists()
