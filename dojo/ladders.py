"""Internal practice paths. Steps are suggestions, never unlock requirements."""
from __future__ import annotations

import json
from dataclasses import dataclass
from pathlib import Path
from typing import Iterable

from dojo.catalog import ROOT, Kata, discover

LADDERS = ROOT / "lessons" / "idea-ladders.json"


@dataclass(frozen=True)
class Step:
    ladder: str
    review: str | None
    advance: str | None


def load_ladders(katas: Iterable[Kata] | None = None, path: Path = LADDERS) -> dict[str, tuple[str, ...]]:
    """Resolve stable IDs, without consulting course order, aliases or user progress."""
    known = {k.id for k in (discover() if katas is None else katas)}
    raw = json.loads(path.read_text(encoding="utf-8"))
    if not isinstance(raw, dict) or not raw:
        raise ValueError(f"{path}: expected named idea ladders")
    result = {}
    for name, ids in raw.items():
        if not name.strip() or not isinstance(ids, list) or len(ids) < 2:
            raise ValueError(f"{path}: {name} needs at least two steps")
        for item in ids:
            if not isinstance(item, str) or item not in known:
                raise ValueError(f"{path}: {name} has unknown kata ID {item!r}")
        if len(set(ids)) != len(ids):
            raise ValueError(f"{path}: repeated kata in {name}")
        result[name] = tuple(ids)
    return result


def options(kata_id: str, ladders: dict[str, tuple[str, ...]], solved: Iterable[str] = ()) -> list[Step]:
    """Review the preceding idea even when solved. Advance past completed steps."""
    done = set(solved)
    steps = []
    for name, ids in ladders.items():
        if kata_id in ids:
            index = ids.index(kata_id)
            review = ids[index - 1] if index else None
            advance = next((item for item in ids[index + 1:] if item not in done), None)
            steps.append(Step(name, review, advance))
    return steps
