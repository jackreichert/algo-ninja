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
    return _load_paths(path, known, "kata")


def load_design_ladders(root: Path = ROOT) -> dict[str, tuple[str, ...]]:
    """Use exercise IDs, never folder numbers, display names or coding progress."""
    known: set[str] = set()
    for path in sorted((root / "system-designs").glob("*/exercise.json")):
        exercise = json.loads(path.read_text(encoding="utf-8"))
        key = exercise.get("id") if isinstance(exercise, dict) else None
        if not isinstance(key, str) or not key.strip() or key in known:
            raise ValueError(f"{path}: missing or duplicate exercise ID {key!r}")
        known.add(key)
    return _load_paths(root / "lessons" / "design-ladders.json", known, "exercise")


def _load_paths(path: Path, known: set[str], kind: str) -> dict[str, tuple[str, ...]]:
    raw = json.loads(path.read_text(encoding="utf-8"))
    if not isinstance(raw, dict) or not raw:
        raise ValueError(f"{path}: expected named idea ladders")
    result = {}
    for name, ids in raw.items():
        if not name.strip() or not isinstance(ids, list) or len(ids) < 2:
            raise ValueError(f"{path}: {name} needs at least two steps")
        for item in ids:
            if not isinstance(item, str) or item not in known:
                raise ValueError(f"{path}: {name} has unknown {kind} ID {item!r}")
        if len(set(ids)) != len(ids):
            raise ValueError(f"{path}: repeated {kind} in {name}")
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


def check_course(root: Path = ROOT) -> int:
    """Validate declared metadata and report optional gaps without blocking new katas."""
    import sys

    from dojo.catalog import Skills, validate

    path = root / "lessons" / "idea-ladders.json"
    try:
        katas = validate(root / "katas")
        ladders = load_ladders(katas, path)
    except json.JSONDecodeError as error:
        print(f"{path}: {error}", file=sys.stderr)
        return 1
    except (OSError, ValueError) as error:
        print(error, file=sys.stderr)
        return 1

    assigned = {item for ids in ladders.values() for item in ids}
    for kata in katas:
        meta = (kata.path / "meta.json").relative_to(root)
        if kata.skills == Skills():
            print(f"Optional: {meta} ({kata.id}) has no skills tags")
        if kata.id not in assigned:
            print(f"Optional: {meta} ({kata.id}) has no step in {path.relative_to(root)}")
    print(f"Checked skills and {len(ladders)} idea ladders for {len(katas)} katas.")
    return 0


if __name__ == "__main__":
    raise SystemExit(check_course())
