"""The catalog is complete, stubs stay blank, and references import."""

from __future__ import annotations

import os
import subprocess

from dojo.catalog import KATAS, REQUIRED, ROOT, discover, resolve
from dojo.loader import load_kata
from dojo.practice import split_hints

REQUIRED_JS = (
    "solution.js",
    "stub.js",
    "reference.js",
    "test_kata.js",
)


def test_catalog_has_the_starter_set():
    katas = discover()
    assert [kata.id for kata in katas] == [f"{i:02d}" for i in range(1, 87)]
    assert [kata.order for kata in katas] == [i * 100 for i in range(1, 87)]
    for kata in katas:
        assert kata.path == KATAS / kata.difficulty / kata.slug
    phrase = resolve("01-phrase-palindrome")
    assert phrase.id == "01"
    assert resolve("phrase-palindrome").id == "01"
    assert resolve("01").path == phrase.path


def test_each_kata_has_its_files_and_a_blank_stub():
    for kata in discover():
        for name in REQUIRED:
            assert (kata.path / name).is_file(), f"{kata.key} missing {name}"
        stub = (kata.path / "stub.py").read_text(encoding="utf-8")
        reference = (kata.path / "reference.py").read_text(encoding="utf-8")
        hints = (kata.path / "hints.md").read_text(encoding="utf-8")
        walk = (kata.path / "walkthrough.md").read_text(encoding="utf-8")
        assert "raise NotImplementedError" in stub
        assert "raise NotImplementedError" not in reference
        assert "```" not in hints
        assert len(split_hints(hints)) == 3
        assert kata.title in (kata.path / "prompt.md").read_text(encoding="utf-8")
        assert "Walkthrough" in walk[:40]
        assert "## 1. The problem and the gotchas" in walk
        assert "## 2. The solutions" in walk
        assert "## 3. The code" in walk
        assert "## Follow-ups" in walk
        for name in REQUIRED_JS:
            assert (kata.path / name).is_file(), f"{kata.key} missing {name}"
        stub_js = (kata.path / "stub.js").read_text(encoding="utf-8")
        reference_js = (kata.path / "reference.js").read_text(encoding="utf-8")
        prompt = (kata.path / "prompt.md").read_text(encoding="utf-8")
        assert 'throw new Error("Not implemented")' in stub_js
        assert 'throw new Error("Not implemented")' not in reference_js
        assert "```javascript" in prompt
        assert "solution.js" in prompt


def test_reference_modules_import():
    previous = os.environ.get("DOJO_REFERENCE")
    os.environ["DOJO_REFERENCE"] = "1"
    try:
        for kata in discover():
            load_kata(kata.path)
    finally:
        if previous is None:
            os.environ.pop("DOJO_REFERENCE", None)
        else:
            os.environ["DOJO_REFERENCE"] = previous


def test_javascript_references_pass():
    env = os.environ.copy()
    env["DOJO_REFERENCE"] = "1"
    paths = [str(kata.path / "test_kata.js") for kata in discover()]
    completed = subprocess.run(
        ["node", "--test", *paths],
        cwd=ROOT,
        env=env,
        check=False,
    )
    assert completed.returncode == 0, "JavaScript references failed. See the node --test output above."
