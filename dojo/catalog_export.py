"""Build the versioned display catalog from validated kata metadata.

The CLI reads source metadata through ``discover`` and does not load this
index. The projection keeps id, slug, title, and minutes, grouped into
easy, medium, hard, and very-hard. Solutions, references, hints, walkthroughs, paths,
and private fixtures are not included.
"""

from __future__ import annotations

import json
from collections.abc import Sequence

from dojo.catalog import DIFFICULTIES, Kata, discover

VERSION = 1


def _bucket_key(kata: Kata) -> tuple[bool, int, str]:
    # Same order as discover: ranked before unranked, then ASCII id.
    return (kata.order is None, kata.order or 0, kata.id)


def _item(kata: Kata) -> dict[str, object]:
    return {
        "id": kata.id,
        "slug": kata.slug,
        "title": kata.title,
        "minutes": kata.minutes,
    }


def export_catalog(katas: Sequence[Kata] | None = None) -> str:
    """Return canonical display JSON. ``None`` reads the live tree; it does not write."""
    chosen = discover() if katas is None else katas
    grouped: dict[str, list[Kata]] = {name: [] for name in DIFFICULTIES}
    for kata in chosen:
        bucket = grouped.get(kata.difficulty)
        if bucket is None:
            raise ValueError(f"invalid difficulty {kata.difficulty}")
        bucket.append(kata)
    buckets = []
    for difficulty in DIFFICULTIES:
        items = sorted(grouped[difficulty], key=_bucket_key)
        buckets.append({"difficulty": difficulty, "items": [_item(kata) for kata in items]})
    payload = {"version": VERSION, "buckets": buckets}
    return json.dumps(payload, indent=2, ensure_ascii=True) + "\n"
