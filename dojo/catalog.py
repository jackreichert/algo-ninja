"""Find katas from meta.json.

Each kata lives at katas/<difficulty>/<slug>/. Course position is the
nonnegative integer ``order`` in that file. ``discover`` sorts by ``order``,
then by id. A kata with no ``order`` follows the ranked ones.
"""

from __future__ import annotations

import json
from dataclasses import dataclass
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
KATAS = ROOT / "katas"
PROGRESS = ROOT / ".dojo" / "progress.json"
DIFFICULTIES = ("easy", "medium", "hard")

REQUIRED = (
    "meta.json",
    "prompt.md",
    "solution.py",
    "stub.py",
    "reference.py",
    "test_kata.py",
    "walkthrough.md",
    "hints.md",
)


@dataclass(frozen=True)
class Kata:
    id: str
    slug: str
    title: str
    pattern: str
    difficulty: str
    minutes: int
    path: Path
    order: int | None = None

    @property
    def key(self) -> str:
        return f"{self.id}-{self.slug}"


def _order_value(meta_path: Path, data: dict[str, object]) -> int | None:
    if "order" not in data or data["order"] is None:
        return None
    raw = data["order"]
    if isinstance(raw, bool) or not isinstance(raw, int) or raw < 0:
        raise ValueError(f"{meta_path}: order must be a nonnegative integer")
    return raw


def _kata_from_meta(meta_path: Path) -> Kata:
    data = json.loads(meta_path.read_text(encoding="utf-8"))
    difficulty = str(data["difficulty"])
    slug = str(data["slug"])
    if difficulty not in DIFFICULTIES:
        names = ", ".join(DIFFICULTIES)
        raise ValueError(f"{meta_path}: difficulty must be one of {names}")
    expected = f"katas/{difficulty}/{slug}/"
    placed = (
        meta_path.parent.parent.parent == KATAS
        and meta_path.parent.parent.name == difficulty
        and meta_path.parent.name == slug
    )
    if not placed:
        raise ValueError(f"{meta_path.parent} does not match its meta. Expected {expected}")
    return Kata(
        id=str(data["id"]),
        slug=slug,
        title=str(data["title"]),
        pattern=str(data["pattern"]),
        difficulty=difficulty,
        minutes=int(data["minutes"]),
        path=meta_path.parent,
        order=_order_value(meta_path, data),
    )


def discover() -> list[Kata]:
    metas = list(KATAS.glob("*/meta.json")) + list(KATAS.glob("*/*/meta.json"))
    found: list[Kata] = []
    seen_ids: set[str] = set()
    seen_slugs: set[str] = set()
    for meta_path in metas:
        kata = _kata_from_meta(meta_path)
        if kata.id in seen_ids:
            raise ValueError(f"{meta_path}: duplicate id {kata.id}")
        if kata.slug in seen_slugs:
            raise ValueError(f"{meta_path}: duplicate slug {kata.slug}")
        seen_ids.add(kata.id)
        seen_slugs.add(kata.slug)
        found.append(kata)
    found.sort(key=lambda kata: (kata.order is None, kata.order if kata.order is not None else 0, kata.id))
    return found


def resolve(token: str, katas: list[Kata] | None = None) -> Kata:
    katas = discover() if katas is None else katas
    needle = token.strip().lower()
    exact = [
        kata
        for kata in katas
        if needle in {kata.id, kata.slug, kata.key, kata.title.lower()}
    ]
    if len(exact) == 1:
        return exact[0]
    prefix = [
        kata
        for kata in katas
        if kata.slug.startswith(needle) or kata.key.startswith(needle) or kata.id == needle
    ]
    if len(prefix) == 1:
        return prefix[0]
    names = ", ".join(kata.key for kata in katas)
    raise SystemExit(f"No single kata matches {token!r}. Known: {names}")


def load_progress() -> dict[str, dict[str, object]]:
    if not PROGRESS.exists():
        return {}
    data = json.loads(PROGRESS.read_text(encoding="utf-8"))
    if not isinstance(data, dict):
        return {}
    return data


def progress_field(lang: str) -> str:
    if lang == "py":
        return "passed"
    if lang == "js":
        return "passed_js"
    raise ValueError(f"Unknown language {lang!r}")


def solves_field(lang: str) -> str:
    if lang == "py":
        return "solves"
    if lang == "js":
        return "solves_js"
    raise ValueError(f"Unknown language {lang!r}")


def solved_at_field(lang: str) -> str:
    if lang == "py":
        return "solved_at"
    if lang == "js":
        return "solved_at_js"
    raise ValueError(f"Unknown language {lang!r}")


def _entry(progress: dict[str, dict[str, object]], kata_id: str) -> dict[str, object]:
    entry = progress.get(kata_id, {})
    return entry if isinstance(entry, dict) else {}


def is_passed(progress: dict[str, dict[str, object]], kata_id: str, lang: str) -> bool:
    return bool(_entry(progress, kata_id).get(progress_field(lang)))


def solve_count(progress: dict[str, dict[str, object]], kata_id: str, lang: str) -> int:
    raw = _entry(progress, kata_id).get(solves_field(lang), 0)
    if isinstance(raw, bool) or not isinstance(raw, int) or raw < 0:
        return 0
    return raw


def solved_at_value(progress: dict[str, dict[str, object]], kata_id: str, lang: str) -> str | None:
    raw = _entry(progress, kata_id).get(solved_at_field(lang))
    return raw if isinstance(raw, str) and raw else None


def clear_progress(kata_id: str, *, langs: tuple[str, ...]) -> None:
    PROGRESS.parent.mkdir(parents=True, exist_ok=True)
    data = load_progress()
    entry = data.get(kata_id, {})
    if not isinstance(entry, dict):
        entry = {}
    for lang in langs:
        entry.pop(progress_field(lang), None)
        entry.pop(solves_field(lang), None)
        entry.pop(solved_at_field(lang), None)
    if entry:
        data[kata_id] = entry
    else:
        data.pop(kata_id, None)
    PROGRESS.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")


def mark_progress(kata_id: str, passed: bool, *, lang: str = "py", **fields: object) -> None:
    PROGRESS.parent.mkdir(parents=True, exist_ok=True)
    data = load_progress()
    entry = data.get(kata_id, {})
    if not isinstance(entry, dict):
        entry = {}
    entry[progress_field(lang)] = passed
    entry.update(fields)
    data[kata_id] = entry
    PROGRESS.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")
