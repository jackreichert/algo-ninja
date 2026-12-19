"""Course order comes from meta.json, and the folder must match it."""

from __future__ import annotations

import json

import pytest

from dojo import catalog


def _write(root, difficulty: str, slug: str, kata_id: str, order: int | None) -> None:
    folder = root / difficulty / slug
    folder.mkdir(parents=True)
    meta: dict[str, object] = {
        "id": kata_id,
        "slug": slug,
        "title": slug,
        "pattern": "arrays",
        "difficulty": difficulty,
        "minutes": 15,
    }
    if order is not None:
        meta["order"] = order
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
