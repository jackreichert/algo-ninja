"""Find katas from meta.json.

Each kata lives at katas/<difficulty>/<slug>/. Course position is the
nonnegative integer ``order`` in that file. ``discover`` sorts by ``order``,
then by id. A kata with no ``order`` follows the ranked ones.

``aliases`` keeps earlier slugs and keys as exact lookup tokens. Identity
stays on ``id`` when a slug or difficulty changes. The display key is
``id-slug``, or that single token when the id and the slug are the same.
Discovery and validation only read metadata; they never move or rewrite files.
"""

from __future__ import annotations

import json
import re
from dataclasses import dataclass
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
KATAS = ROOT / "katas"
PROGRESS = ROOT / ".dojo" / "progress.json"
DIFFICULTIES = ("easy", "medium", "hard", "very-hard")
_TOKEN = re.compile(r"[a-z0-9]+(?:-[a-z0-9]+)*")

REQUIRED = (
    "meta.json",
    "prompt.md",
    "solution.py",
    "stub.py",
    "reference.py",
    "test_kata.py",
    "walkthrough.md",
    "hints.md",
    "lesson.md",
)


@dataclass(frozen=True)
class Skills:
    concepts: tuple[str, ...] = ()
    structures: tuple[str, ...] = ()
    techniques: tuple[str, ...] = ()

    def covers(self, *tags: str) -> bool:
        return set(tags).issubset(self.concepts + self.structures + self.techniques)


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
    aliases: tuple[str, ...] = ()
    skills: Skills = Skills()

    @property
    def key(self) -> str:
        # The id is already the public name, so do not append the slug again.
        if self.id == self.slug:
            return self.id
        return f"{self.id}-{self.slug}"


def _order_value(meta_path: Path, data: dict[str, object]) -> int | None:
    if "order" not in data or data["order"] is None:
        return None
    raw = data["order"]
    if isinstance(raw, bool) or not isinstance(raw, int) or raw < 0:
        raise ValueError(f"{meta_path}: order must be a nonnegative integer")
    return raw


def _required(meta_path: Path, data: dict[str, object], field: str) -> object:
    if field not in data:
        raise ValueError(f"{meta_path}: missing {field}")
    return data[field]


def _text(meta_path: Path, field: str, value: object) -> str:
    if not isinstance(value, str) or not value.strip():
        raise ValueError(f"{meta_path}: {field} must be a non-empty string")
    return value


def _token(meta_path: Path, field: str, value: object) -> str:
    if isinstance(value, str) and (
        value in {".", ".."} or any(mark in value for mark in ("..", "/", "\\", "\x00"))
    ):
        raise ValueError(f"{meta_path}: {field} path traversal")
    if not isinstance(value, str) or _TOKEN.fullmatch(value) is None:
        raise ValueError(f"{meta_path}: {field} must be a lowercase kebab-case token")
    return value


def _aliases(meta_path: Path, data: dict[str, object]) -> tuple[str, ...]:
    if "aliases" not in data:
        return ()
    raw = data["aliases"]
    if not isinstance(raw, list):
        raise ValueError(f"{meta_path}: aliases must be a list of tokens")
    return tuple(_token(meta_path, "alias", item) for item in raw)


def _skills(meta_path: Path, data: dict[str, object]) -> Skills:
    if "skills" not in data:
        return Skills()
    raw = data["skills"]
    if not isinstance(raw, dict) or not raw:
        raise ValueError(f"{meta_path}: skills must be a nonempty object")
    groups = {}
    for group, values in raw.items():
        if group not in ("concepts", "structures", "techniques"):
            raise ValueError(f"{meta_path}: unknown skills group {group}")
        if not isinstance(values, list) or not values:
            raise ValueError(f"{meta_path}: skills.{group} must be a nonempty list")
        tags = tuple(_token(meta_path, f"skills.{group}", tag) for tag in values)
        if len(tags) != len(set(tags)):
            raise ValueError(f"{meta_path}: duplicate skills.{group} tag")
        groups[group] = tags
    return Skills(**groups)


def _minutes(meta_path: Path, data: dict[str, object]) -> int:
    value = _required(meta_path, data, "minutes")
    if isinstance(value, bool) or not isinstance(value, int) or value < 0:
        raise ValueError(f"{meta_path}: minutes must be a nonnegative integer")
    return value


def _difficulty(meta_path: Path, data: dict[str, object]) -> str:
    value = _required(meta_path, data, "difficulty")
    if not isinstance(value, str) or value not in DIFFICULTIES:
        names = ", ".join(DIFFICULTIES)
        raise ValueError(f"{meta_path}: difficulty must be one of {names}")
    return value


def _read_meta(meta_path: Path) -> dict[str, object]:
    try:
        loaded = json.loads(meta_path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as error:
        raise ValueError(f"{meta_path}: metadata is not valid JSON") from error
    if not isinstance(loaded, dict):
        raise ValueError(f"{meta_path}: metadata must be an object")
    return loaded


def _ensure_inside(path: Path, root: Path) -> None:
    if ".." in path.parts:
        raise ValueError(f"{path}: path traversal outside the catalog root")
    try:
        path.resolve().relative_to(root.resolve())
    except ValueError:
        raise ValueError(f"{path}: path traversal outside the catalog root") from None


def _reject_escaped_links(root: Path) -> None:
    for difficulty in root.iterdir():
        if difficulty.name.startswith("."):
            continue
        _ensure_inside(difficulty, root)
        if not difficulty.is_dir():
            continue
        for child in difficulty.iterdir():
            if child.name.startswith("."):
                continue
            _ensure_inside(child, root)
            meta = child / "meta.json"
            if meta.is_symlink():
                _ensure_inside(meta, root)


def _relative_meta(meta_path: Path, root: Path) -> Path:
    try:
        relative = meta_path.relative_to(root)
    except ValueError:
        raise ValueError(f"{meta_path}: path traversal outside the catalog root") from None
    _ensure_inside(meta_path, root)
    return relative


def _kata_from_meta(meta_path: Path, root: Path) -> Kata:
    relative = _relative_meta(meta_path, root)
    data = _read_meta(meta_path)
    difficulty = _difficulty(meta_path, data)
    slug = _token(meta_path, "slug", _required(meta_path, data, "slug"))
    if relative.parts != (difficulty, slug, "meta.json"):
        expected = f"katas/{difficulty}/{slug}/"
        raise ValueError(f"{meta_path.parent} does not match its meta. Expected {expected}")
    return Kata(
        id=_token(meta_path, "id", _required(meta_path, data, "id")),
        slug=slug,
        title=_text(meta_path, "title", _required(meta_path, data, "title")),
        pattern=_text(meta_path, "pattern", _required(meta_path, data, "pattern")),
        difficulty=difficulty,
        minutes=_minutes(meta_path, data),
        path=meta_path.parent,
        order=_order_value(meta_path, data),
        aliases=_aliases(meta_path, data),
        skills=_skills(meta_path, data),
    )


def _lookup_sources(kata: Kata) -> list[tuple[str, str]]:
    sources = [("id", kata.id), ("slug", kata.slug), ("key", kata.key)]
    sources.extend(("aliases", alias) for alias in kata.aliases)
    return sources


def _reject_lookup_collisions(katas: list[Kata]) -> None:
    """Exact id, slug, key, and alias tokens may overlap only on one kata."""
    owner: dict[str, tuple[str, str, Path]] = {}
    for kata in katas:
        meta = kata.path / "meta.json"
        for field, token in _lookup_sources(kata):
            previous = owner.get(token)
            if previous is None:
                owner[token] = (kata.id, field, meta)
                continue
            previous_id, previous_field, previous_meta = previous
            if previous_id == kata.id:
                continue
            if field == "aliases":
                reported_meta, reported_field = meta, field
                other_meta, other_field = previous_meta, previous_field
            elif previous_field == "aliases":
                reported_meta, reported_field = previous_meta, previous_field
                other_meta, other_field = meta, field
            else:
                reported_meta, reported_field = meta, field
                other_meta, other_field = previous_meta, previous_field
            first_id, second_id = sorted((previous_id, kata.id))
            raise ValueError(
                f"{reported_meta}: {reported_field}: lookup token {token!r} "
                f"is used by {first_id} and {second_id} ({other_meta}: {other_field})"
            )


def _discover_root(root: Path) -> list[Kata]:
    if not root.is_dir():
        return []
    _reject_escaped_links(root)
    metas = list(root.glob("*/meta.json")) + list(root.glob("*/*/meta.json"))
    found: list[Kata] = []
    seen_ids: set[str] = set()
    seen_slugs: set[str] = set()
    for meta_path in metas:
        kata = _kata_from_meta(meta_path, root)
        if kata.id in seen_ids:
            raise ValueError(f"{meta_path}: duplicate id {kata.id}")
        if kata.slug in seen_slugs:
            raise ValueError(f"{meta_path}: duplicate slug {kata.slug}")
        seen_ids.add(kata.id)
        seen_slugs.add(kata.slug)
        found.append(kata)
    _reject_lookup_collisions(found)
    found.sort(key=lambda kata: (kata.order is None, kata.order or 0, kata.id))
    return found


def discover() -> list[Kata]:
    return _discover_root(KATAS)


def validate(path: Path) -> list[Kata]:
    """Read a proposed catalog root or kata directory. Never creates or edits files."""
    given = Path(path)
    if ".." in given.parts:
        raise ValueError(f"{given}: path traversal outside the catalog root")
    if not given.exists():
        raise ValueError(f"{given}: catalog path does not exist")
    if not given.is_dir():
        raise ValueError(f"{given}: catalog path is not a directory")
    if (given / "meta.json").is_file():
        if given.parent.name not in DIFFICULTIES:
            raise ValueError(
                f"{given} does not match its meta. Expected katas/<difficulty>/{given.name}/"
            )
        catalog_root = given.parent.parent
        _ensure_inside(given, catalog_root)
        return _discover_root(catalog_root)
    return _discover_root(given)


def _exact_tokens(kata: Kata) -> set[str]:
    return {kata.id, kata.slug, kata.key, kata.title.lower(), *kata.aliases}


def resolve(token: str, katas: list[Kata] | None = None) -> Kata:
    katas = discover() if katas is None else katas
    needle = token.strip().lower()
    exact = [kata for kata in katas if needle in _exact_tokens(kata)]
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
