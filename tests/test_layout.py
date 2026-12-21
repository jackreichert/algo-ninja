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


# Ids 01-86 keep their slug and difficulty. A later kata may be inserted, share
# an order, or omit order, without renumbering these.
BASELINE = (
    ("01", "phrase-palindrome", "easy"),
    ("02", "subsequence", "easy"),
    ("03", "squared-sorted", "easy"),
    ("04", "widest-hold", "medium"),
    ("05", "caught-rain", "medium"),
    ("06", "products-aside", "medium"),
    ("07", "best-stretch", "medium"),
    ("08", "lone-signal", "easy"),
    ("09", "plain-stack", "easy"),
    ("10", "ring-queue", "easy"),
    ("11", "singly-list", "easy"),
    ("12", "chain-map", "medium"),
    ("13", "min-heap", "medium"),
    ("14", "bracket-match", "easy"),
    ("15", "bubble-sort", "easy"),
    ("16", "selection-sort", "easy"),
    ("17", "insertion-sort", "easy"),
    ("18", "merge-sort", "medium"),
    ("19", "merge-blocks", "medium"),
    ("20", "splice-block", "medium"),
    ("21", "thin-schedule", "medium"),
    ("22", "unmakeable-change", "easy"),
    ("23", "three-sum", "medium"),
    ("24", "first-unique", "easy"),
    ("25", "pair-sum", "easy"),
    ("26", "grouped-labels", "medium"),
    ("27", "unique-window", "medium"),
    ("28", "covering-window", "hard"),
    ("29", "plain-search", "easy"),
    ("30", "rotated-search", "medium"),
    ("31", "ferry-load", "medium"),
    ("32", "min-stack", "medium"),
    ("33", "warmer-span", "medium"),
    ("34", "bar-span", "hard"),
    ("35", "window-peaks", "hard"),
    ("36", "reverse-relay", "easy"),
    ("37", "doubly-list", "medium"),
    ("38", "relay-cycle", "easy"),
    ("39", "merge-relays", "easy"),
    ("40", "recent-cache", "medium"),
    ("41", "plain-tree", "easy"),
    ("42", "leaf-totals", "easy"),
    ("43", "row-bands", "easy"),
    ("44", "search-tree", "medium"),
    ("45", "even-tree", "hard"),
    ("46", "closest-value", "easy"),
    ("47", "ordered-tree", "medium"),
    ("48", "common-lead", "medium"),
    ("49", "bent-path", "hard"),
    ("50", "flat-tree", "medium"),
    ("51", "prefix-tree", "medium"),
    ("52", "grid-distance", "medium"),
    ("53", "mold-spread", "medium"),
    ("54", "open-wings", "medium"),
    ("55", "quarter-turn", "medium"),
    ("56", "rollout-order", "medium"),
    ("57", "strong-circles", "hard"),
    ("58", "union-find", "medium"),
    ("59", "extra-road", "medium"),
    ("60", "lightest-span", "medium"),
    ("61", "heap-sort", "medium"),
    ("62", "kth-largest", "medium"),
    ("63", "frequent-alerts", "medium"),
    ("64", "running-median", "hard"),
    ("65", "min-rooms", "medium"),
    ("66", "short-codes", "medium"),
    ("67", "quick-sort", "medium"),
    ("68", "counting-sort", "medium"),
    ("69", "radix-sort", "medium"),
    ("70", "bucket-sort", "medium"),
    ("71", "needle-scan", "medium"),
    ("72", "power-set", "medium"),
    ("73", "nest-pairs", "medium"),
    ("74", "orderings", "medium"),
    ("75", "letter-path", "medium"),
    ("76", "quiet-sum", "medium"),
    ("77", "rising-run", "medium"),
    ("78", "fewest-coins", "medium"),
    ("79", "even-pack", "medium"),
    ("80", "common-thread", "medium"),
    ("81", "edit-span", "medium"),
    ("82", "maybe-set", "medium"),
    ("83", "cheapest-route", "medium"),
    ("84", "refund-route", "hard"),
    ("85", "guided-route", "hard"),
    ("86", "pipe-flow", "hard"),
)


def test_catalog_has_the_starter_set():
    katas = discover()
    by_id = {kata.id: kata for kata in katas}
    assert [kata_id for kata_id, _slug, _difficulty in BASELINE] == [f"{i:02d}" for i in range(1, 87)]
    assert {kata_id for kata_id, _slug, _difficulty in BASELINE} <= set(by_id)
    for kata_id, slug, difficulty in BASELINE:
        kata = by_id[kata_id]
        assert kata.slug == slug
        assert kata.difficulty == difficulty
        assert kata.path == KATAS / difficulty / slug
    ranked = [
        by_id[kata_id].order
        for kata_id, _slug, _difficulty in BASELINE
        if by_id[kata_id].order is not None
    ]
    assert ranked == sorted(ranked)
    names = {
        path.name
        for path in KATAS.iterdir()
        if path.is_dir() and not path.name.startswith((".", "_"))
    }
    assert names == {"easy", "medium", "hard", "very-hard"}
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
        lecture = (kata.path / "lesson.md").read_text(encoding="utf-8")
        assert lecture.startswith(f"# Lesson: {kata.title}\n"), kata.key
        banners = (
            "This lesson explains the idea. It does not show the moves that pass the tests.",
            "This lesson gives away the answer. It names the move that solves the kata.",
        )
        assert sum(banner in lecture[:600] for banner in banners) == 1, kata.key
        cursor = 0
        for heading in (
            "## What it is",
            "## Why it matters",
            "## How it is used",
            "## On this kata",
            "## Check",
        ):
            found = lecture.find("\n" + heading + "\n", cursor)
            assert found > cursor, f"{kata.key} missing {heading}"
            cursor = found
        assert "?" in lecture[cursor:], kata.key
        for fence in ("```python", "```javascript", "```js", "```py"):
            assert fence not in lecture, kata.key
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
