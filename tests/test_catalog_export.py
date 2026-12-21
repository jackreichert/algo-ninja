"""Display JSON is deterministic and stays free of private kata files."""

from __future__ import annotations

import json

from dojo import catalog
from dojo.catalog import ROOT, discover, resolve
from dojo.catalog_export import export_catalog

SENTINEL = "PRIVATE_FIXTURE_DATA"
SHAPE = """\
{
  "version": 1,
  "buckets": [
    {
      "difficulty": "easy",
      "items": [
        {
          "id": "01",
          "slug": "phrase-palindrome",
          "title": "Phrase palindrome",
          "minutes": 15
        }
      ]
    },
    {
      "difficulty": "medium",
      "items": []
    },
    {
      "difficulty": "hard",
      "items": []
    },
    {
      "difficulty": "very-hard",
      "items": []
    }
  ]
}
"""


def _write(
    root,
    difficulty: str,
    slug: str,
    kata_id: str,
    order: int | None,
    *,
    aliases=None,
    title: str | None = None,
) -> None:
    folder = root / difficulty / slug
    folder.mkdir(parents=True)
    meta = {
        "id": kata_id,
        "slug": slug,
        "title": title or slug,
        "pattern": "arrays",
        "difficulty": difficulty,
        "minutes": 15,
    }
    if order is not None:
        meta["order"] = order
    if aliases:
        meta["aliases"] = aliases
    (folder / "meta.json").write_text(json.dumps(meta), encoding="utf-8")
    for name in ("reference.py", "solution.py", "hints.md", "walkthrough.md", "lesson.md"):
        (folder / name).write_text(SENTINEL + " " + name + "\n", encoding="utf-8")
    private = folder / "fixtures"
    private.mkdir()
    (private / "hidden.json").write_text(SENTINEL, encoding="utf-8")


def _fixture(root, specs) -> None:
    for difficulty, slug, kata_id, order, aliases in specs:
        _write(root, difficulty, slug, kata_id, order, aliases=aliases)


def test_empty_index_does_not_read_the_live_catalog():
    text = export_catalog([])
    data = json.loads(text)
    assert data["version"] == 1
    assert [bucket["difficulty"] for bucket in data["buckets"]] == ["easy", "medium", "hard", "very-hard"]
    assert all(bucket["items"] == [] for bucket in data["buckets"])
    assert "phrase-palindrome" not in text


def test_display_shape_is_versioned_and_canonical(tmp_path):
    root = tmp_path / "course"
    _write(root, "easy", "phrase-palindrome", "01", 100, title="Phrase palindrome")
    text = export_catalog(catalog.validate(root))
    assert text == SHAPE
    assert SENTINEL not in text
    assert "reference.py" not in text
    assert "hints.md" not in text
    assert "walkthrough.md" not in text
    assert "lesson.md" not in text
    assert "solution.py" not in text


def test_opposite_insertion_orders_export_the_same_bytes(tmp_path):
    specs = [
        ("easy", "later", "0", None, None),
        ("medium", "mid", "c", 5, None),
        ("easy", "two", "2", 5, None),
        ("easy", "ten", "10", 5, ["old-ten"]),
        ("hard", "first", "b", 1, None),
    ]
    forward = tmp_path / "forward"
    backward = tmp_path / "backward"
    _fixture(forward, specs)
    _fixture(backward, list(reversed(specs)))
    first = catalog.validate(forward)
    second = catalog.validate(backward)
    assert [kata.id for kata in first] == [kata.id for kata in second] == ["b", "10", "2", "c", "0"]
    assert export_catalog(first) == export_catalog(second)
    assert export_catalog(list(reversed(first))) == export_catalog(first)
    data = json.loads(export_catalog(first))
    assert [bucket["difficulty"] for bucket in data["buckets"]] == ["easy", "medium", "hard", "very-hard"]
    assert [item["id"] for item in data["buckets"][0]["items"]] == ["10", "2", "0"]
    assert [item["id"] for item in data["buckets"][1]["items"]] == ["c"]
    assert [item["id"] for item in data["buckets"][2]["items"]] == ["b"]
    assert data["buckets"][3]["items"] == []
    assert "old-ten" not in export_catalog(first)
    assert SENTINEL not in export_catalog(first)
    assert catalog.resolve("old-ten", first).id == "10"


def test_live_export_round_trips_legacy_identity_without_a_build_file():
    index = ROOT / "catalog.json"
    existed = index.exists()
    phrase = resolve("01")
    assert phrase.key == "01-phrase-palindrome"
    assert resolve(phrase.key).id == "01"
    text = export_catalog()
    assert index.exists() is existed
    data = json.loads(text)
    assert data["version"] == 1
    assert [bucket["difficulty"] for bucket in data["buckets"]] == ["easy", "medium", "hard", "very-hard"]
    items = [item for bucket in data["buckets"] for item in bucket["items"]]
    baseline = {f"{number:02d}" for number in range(1, 87)}
    assert baseline <= {item["id"] for item in items}
    assert data["buckets"][0]["items"][0]["id"] == "01"
    exported = next(item for item in items if item["id"] == "01")
    assert exported == {
        "id": "01",
        "slug": "phrase-palindrome",
        "title": "Phrase palindrome",
        "minutes": 15,
    }
    for difficulty, bucket in zip(("easy", "medium", "hard", "very-hard"), data["buckets"], strict=True):
        expected = [kata.id for kata in discover() if kata.difficulty == difficulty]
        assert [item["id"] for item in bucket["items"]] == expected
    for item in items:
        assert set(item) == {"id", "slug", "title", "minutes"}
    for banned in ("reference.py", "solution.py", "solution.js", "hints.md", "walkthrough.md", "lesson.md"):
        assert banned not in text
