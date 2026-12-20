"""Course order comes from meta.json, and the folder must match it."""

from __future__ import annotations

import json
import shutil
from pathlib import Path

import pytest

from dojo import catalog
from dojo.catalog import KATAS, ROOT
from dojo.catalog_export import export_catalog


def _write(
    root,
    difficulty: str,
    slug: str,
    kata_id: str,
    order: int | None,
    *,
    aliases: list[str] | None = None,
    title: str | None = None,
) -> None:
    folder = root / difficulty / slug
    folder.mkdir(parents=True)
    meta: dict[str, object] = {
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


def _dump(folder, meta: dict[str, object]) -> None:
    folder.mkdir(parents=True, exist_ok=True)
    (folder / "meta.json").write_text(json.dumps(meta), encoding="utf-8")


def test_order_sorts_across_difficulties(tmp_path, monkeypatch):
    monkeypatch.setattr(catalog, "KATAS", tmp_path)
    _write(tmp_path, "hard", "sooner", "z", 10)
    _write(tmp_path, "easy", "tied-b", "b", 10)
    _write(tmp_path, "medium", "tied-a", "a", 10)
    _write(tmp_path, "easy", "later", "m", None)
    assert [kata.id for kata in catalog.discover()] == ["a", "b", "z", "m"]


def test_folder_must_match_difficulty_and_slug(tmp_path, monkeypatch):
    monkeypatch.setattr(catalog, "KATAS", tmp_path)
    folder = tmp_path / "easy" / "wrong"
    folder.mkdir(parents=True)
    meta = {
        "id": "aa",
        "slug": "right",
        "title": "Right",
        "pattern": "arrays",
        "difficulty": "easy",
        "minutes": 15,
        "order": 1,
    }
    (folder / "meta.json").write_text(json.dumps(meta), encoding="utf-8")
    with pytest.raises(ValueError, match=r"katas/easy/right/"):
        catalog.discover()
    with pytest.raises(ValueError, match=r"katas/easy/right/"):
        catalog.validate(tmp_path)


def test_a_numbered_folder_is_rejected(tmp_path, monkeypatch):
    monkeypatch.setattr(catalog, "KATAS", tmp_path)
    folder = tmp_path / "01-old-name"
    folder.mkdir()
    meta = {
        "id": "01",
        "slug": "old-name",
        "title": "Old",
        "pattern": "arrays",
        "difficulty": "easy",
        "minutes": 15,
        "order": 100,
    }
    (folder / "meta.json").write_text(json.dumps(meta), encoding="utf-8")
    with pytest.raises(ValueError, match=r"katas/easy/old-name/"):
        catalog.discover()
    with pytest.raises(ValueError, match=r"katas/easy/old-name/"):
        catalog.validate(tmp_path)


def test_zero_order_ranks_before_a_missing_order(tmp_path, monkeypatch):
    monkeypatch.setattr(catalog, "KATAS", tmp_path)
    _write(tmp_path, "easy", "none", "b", None)
    _write(tmp_path, "medium", "zero", "a", 0)
    found = catalog.discover()
    assert [kata.id for kata in found] == ["a", "b"]
    assert found[0].aliases == ()


def test_ascii_id_breaks_equal_order_ties(tmp_path, monkeypatch):
    monkeypatch.setattr(catalog, "KATAS", tmp_path)
    _write(tmp_path, "easy", "two", "2", 5)
    _write(tmp_path, "easy", "ten", "10", 5)
    assert [kata.id for kata in catalog.discover()] == ["10", "2"]


def test_rename_and_move_keep_identity_and_state_key(tmp_path, monkeypatch):
    monkeypatch.setattr(catalog, "KATAS", tmp_path)
    _write(tmp_path, "easy", "phrase-palindrome", "01", 100, title="Phrase palindrome")
    original = catalog.discover()[0]
    assert original.key == "01-phrase-palindrome"
    shutil.rmtree(tmp_path / "easy")
    _write(
        tmp_path,
        "medium",
        "palindrome-phrase",
        "01",
        400,
        title="Phrase palindrome",
        aliases=["phrase-palindrome", "01-phrase-palindrome"],
    )
    moved = catalog.discover()[0]
    assert moved.id == original.id == "01"
    assert moved.difficulty == "medium"
    assert moved.slug == "palindrome-phrase"
    assert moved.path != original.path
    assert moved.aliases == ("phrase-palindrome", "01-phrase-palindrome")
    assert catalog.resolve("01").id == "01"
    assert catalog.resolve("phrase-palindrome").id == "01"
    assert catalog.resolve("01-phrase-palindrome").id == "01"
    assert catalog.resolve(moved.key).id == "01"
    progress = {"01": {"passed": True, "passed_js": False}}
    assert catalog.is_passed(progress, moved.id, "py") is True
    assert catalog.is_passed(progress, original.id, "py") is True


def test_same_kata_aliases_are_not_ambiguous(tmp_path, monkeypatch):
    monkeypatch.setattr(catalog, "KATAS", tmp_path)
    _write(tmp_path, "easy", "same-slug", "01", 1, aliases=["same-slug", "01"])
    assert catalog.resolve("same-slug").id == "01"
    assert catalog.resolve("01").key == "01-same-slug"


def test_alias_colliding_with_another_slug_is_rejected(tmp_path, monkeypatch):
    monkeypatch.setattr(catalog, "KATAS", tmp_path)
    _write(tmp_path, "easy", "one", "01", 1, aliases=["two"])
    _write(tmp_path, "medium", "two", "02", 2)
    with pytest.raises(ValueError, match="lookup token 'two'"):
        catalog.discover()


def test_computed_keys_must_not_collide(tmp_path, monkeypatch):
    monkeypatch.setattr(catalog, "KATAS", tmp_path)
    _write(tmp_path, "easy", "b-c", "a", 1)
    _write(tmp_path, "medium", "c", "a-b", 2)
    with pytest.raises(ValueError, match="lookup token 'a-b-c'"):
        catalog.discover()


def test_duplicate_slug_is_rejected(tmp_path, monkeypatch):
    monkeypatch.setattr(catalog, "KATAS", tmp_path)
    _write(tmp_path, "easy", "same", "01", 1)
    _write(tmp_path, "medium", "same", "02", 2)
    with pytest.raises(ValueError, match="duplicate slug"):
        catalog.discover()


def test_duplicate_id_is_rejected(tmp_path, monkeypatch):
    monkeypatch.setattr(catalog, "KATAS", tmp_path)
    _write(tmp_path, "easy", "one", "01", 1)
    _write(tmp_path, "medium", "two", "01", 2)
    with pytest.raises(ValueError, match="duplicate id"):
        catalog.discover()


@pytest.mark.parametrize("order", [-1, True, 1.5, "3"])
def test_invalid_order_is_rejected(tmp_path, monkeypatch, order):
    monkeypatch.setattr(catalog, "KATAS", tmp_path)
    _dump(
        tmp_path / "easy" / "one",
        {
            "id": "01",
            "slug": "one",
            "title": "One",
            "pattern": "arrays",
            "difficulty": "easy",
            "minutes": 15,
            "order": order,
        },
    )
    with pytest.raises(ValueError, match="order must be a nonnegative integer"):
        catalog.discover()


def test_required_fields_and_string_ids(tmp_path, monkeypatch):
    monkeypatch.setattr(catalog, "KATAS", tmp_path)
    folder = tmp_path / "easy" / "one"
    _dump(
        folder,
        {
            "id": "01",
            "slug": "one",
            "pattern": "arrays",
            "difficulty": "easy",
            "minutes": 15,
        },
    )
    with pytest.raises(ValueError, match="missing title"):
        catalog.discover()
    _dump(
        folder,
        {
            "id": 1,
            "slug": "one",
            "title": "One",
            "pattern": "arrays",
            "difficulty": "easy",
            "minutes": 15,
        },
    )
    with pytest.raises(ValueError, match="id must be a lowercase kebab-case token"):
        catalog.discover()
    meta = json.loads((folder / "meta.json").read_text(encoding="utf-8"))
    meta["id"] = "01"
    meta["minutes"] = -1
    _dump(folder, meta)
    with pytest.raises(ValueError, match="minutes must be a nonnegative integer"):
        catalog.discover()
    meta["minutes"] = 15
    meta["aliases"] = "old-name"
    _dump(folder, meta)
    with pytest.raises(ValueError, match="aliases must be a list of tokens"):
        catalog.discover()


def test_invalid_difficulty_is_rejected(tmp_path, monkeypatch):
    monkeypatch.setattr(catalog, "KATAS", tmp_path)
    _dump(
        tmp_path / "easy" / "one",
        {
            "id": "01",
            "slug": "one",
            "title": "One",
            "pattern": "arrays",
            "difficulty": "expert",
            "minutes": 15,
        },
    )
    with pytest.raises(ValueError, match="difficulty must be one of easy, medium, hard"):
        catalog.discover()


def test_slug_path_traversal_is_rejected(tmp_path, monkeypatch):
    monkeypatch.setattr(catalog, "KATAS", tmp_path)
    _dump(
        tmp_path / "easy" / "ok",
        {
            "id": "01",
            "slug": "../secret",
            "title": "Secret",
            "pattern": "arrays",
            "difficulty": "easy",
            "minutes": 15,
        },
    )
    with pytest.raises(ValueError, match="path traversal"):
        catalog.discover()


def test_proposed_path_traversal_does_not_write(tmp_path):
    root = tmp_path / "course"
    root.mkdir()
    escaped = root / "easy" / ".." / ".." / "course"
    before = _snapshot(tmp_path)
    with pytest.raises(ValueError, match="path traversal"):
        catalog.validate(escaped)
    assert not (tmp_path / "etc").exists()
    assert _snapshot(tmp_path) == before


def test_missing_proposal_is_not_created(tmp_path):
    missing = tmp_path / "missing"
    with pytest.raises(ValueError, match="does not exist"):
        catalog.validate(missing)
    assert not missing.exists()


def test_validate_reads_a_proposed_tree_without_editing_it(tmp_path):
    root = tmp_path / "course"
    _write(root, "hard", "sooner", "z", 1)
    _write(root, "easy", "later", "a", 2)
    before = _snapshot(root)
    assert [kata.id for kata in catalog.validate(root)] == ["z", "a"]
    assert [kata.id for kata in catalog.validate(root / "easy" / "later")] == ["z", "a"]
    assert _snapshot(root) == before


def test_symlink_meta_outside_the_root_is_rejected(tmp_path, monkeypatch):
    root = tmp_path / "katas"
    monkeypatch.setattr(catalog, "KATAS", root)
    folder = root / "easy" / "linked"
    folder.mkdir(parents=True)
    secret = tmp_path / "secret-meta.json"
    secret.write_text(
        json.dumps(
            {
                "id": "01",
                "slug": "linked",
                "title": "PRIVATE_FIXTURE_DATA",
                "pattern": "arrays",
                "difficulty": "easy",
                "minutes": 15,
                "order": 1,
            }
        ),
        encoding="utf-8",
    )
    (folder / "meta.json").symlink_to(secret)
    with pytest.raises(ValueError, match="path traversal"):
        catalog.discover()


def test_symlink_directory_outside_the_root_is_rejected(tmp_path, monkeypatch):
    root = tmp_path / "katas"
    monkeypatch.setattr(catalog, "KATAS", root)
    outside = tmp_path / "outside"
    outside.mkdir()
    (outside / "meta.json").write_text(
        json.dumps(
            {
                "id": "01",
                "slug": "linked",
                "title": "PRIVATE_FIXTURE_DATA",
                "pattern": "arrays",
                "difficulty": "easy",
                "minutes": 15,
                "order": 1,
            }
        ),
        encoding="utf-8",
    )
    link = root / "easy" / "linked"
    link.parent.mkdir(parents=True)
    link.symlink_to(outside, target_is_directory=True)
    with pytest.raises(ValueError, match="path traversal"):
        catalog.discover()
    with pytest.raises(ValueError, match="path traversal"):
        catalog.validate(link)


def test_same_id_and_slug_show_one_name(tmp_path, monkeypatch):
    monkeypatch.setattr(catalog, "KATAS", tmp_path)
    _write(tmp_path, "easy", "phrase-palindrome", "01", 100, title="Phrase palindrome")
    _write(tmp_path, "medium", "quiet-sum", "quiet-sum", 150, title="Quiet sum")
    found = {kata.id: kata for kata in catalog.discover()}
    assert found["01"].key == "01-phrase-palindrome"
    assert found["quiet-sum"].key == "quiet-sum"
    assert catalog.resolve("01").id == "01"
    assert catalog.resolve("phrase-palindrome").id == "01"
    assert catalog.resolve("01-phrase-palindrome").id == "01"
    assert catalog.resolve("quiet-sum").id == "quiet-sum"
    with pytest.raises(SystemExit, match="No single kata matches"):
        catalog.resolve("quiet-sum-quiet-sum")


def test_live_catalog_keeps_string_ids_and_legacy_key():
    katas = catalog.discover()
    by_id = {kata.id: kata for kata in katas}
    baseline = [f"{number:02d}" for number in range(1, 87)]
    assert set(baseline) <= set(by_id)
    ranked = [by_id[kata_id].order for kata_id in baseline if by_id[kata_id].order is not None]
    assert ranked == sorted(ranked)
    phrase = catalog.resolve("01")
    assert phrase.slug == "phrase-palindrome"
    assert phrase.key == "01-phrase-palindrome"
    assert phrase.aliases == ()
    assert catalog.resolve("01-phrase-palindrome").path == phrase.path
    assert phrase.path == KATAS / "easy" / "phrase-palindrome"


def test_reading_the_catalog_does_not_mutate_the_checkout():
    before = _snapshot(KATAS)
    index = ROOT / "catalog.json"
    existed = index.exists()
    catalog.discover()
    catalog.validate(KATAS)
    export_catalog()
    assert _snapshot(KATAS) == before
    assert index.exists() is existed


def _snapshot(root: Path) -> list[tuple[str, int, int]]:
    rows = []
    for path in sorted(root.rglob("*")):
        stat = path.lstat()
        rows.append((str(path.relative_to(root)), stat.st_mtime_ns, stat.st_size))
    return rows
