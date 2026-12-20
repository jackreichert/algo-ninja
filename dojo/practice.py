"""Hint ladder, drills, and a clean sheet for a second solve."""

from __future__ import annotations

import json
import re
from datetime import datetime, timezone
from pathlib import Path

from dojo.catalog import (
    ROOT,
    Kata,
    _TOKEN,
    is_passed,
    load_progress,
    mark_progress,
    solve_count,
    solved_at_value,
    solves_field,
)

HINTS = ROOT / ".dojo" / "hints.json"
SESSION = ROOT / ".dojo" / "session.json"
ROUNDS = ROOT / ".dojo" / "rounds.jsonl"
ATTEMPTS = ROOT / ".dojo" / "attempts"
ATTEMPTS_LOG = ROOT / ".dojo" / "attempts.jsonl"
# Id, then stamp, then an optional collision. The stamp is fixed on the right
# so a hyphenated id may itself contain digits.
_ARCHIVE_NAME = re.compile(
    rf"({_TOKEN.pattern})-(\d{{8}}T\d{{6}}Z)(?:-(\d+))?\.(py|js)"
)

TALK = """Before you type:
1. Restate the contract in one sentence.
2. Name a slow solution and its cost.
3. Name a better solution and its cost.
4. Then code, and say what each block does.
"""


def split_hints(text: str) -> list[str]:
    parts = re.split(r"(?m)^##\s+(\d+)\s*$", text)
    numbered: dict[int, str] = {}
    if len(parts) % 2 != 1:
        raise ValueError("hints are malformed")
    for index in range(1, len(parts), 2):
        numbered[int(parts[index])] = parts[index + 1].strip()
    if sorted(numbered) != [1, 2, 3]:
        raise ValueError("hints need sections 1, 2, and 3")
    return [numbered[1], numbered[2], numbered[3]]


def extract_followups(text: str) -> str:
    match = re.search(r"(?m)^## Follow-ups\s*$", text)
    if match is None:
        return ""
    rest = text[match.end() :]
    next_heading = re.search(r"(?m)^## ", rest)
    body = rest[: next_heading.start()] if next_heading else rest
    return body.strip()


def _load_json(path: Path) -> dict:
    if not path.exists():
        return {}
    data = json.loads(path.read_text(encoding="utf-8"))
    return data if isinstance(data, dict) else {}


def _save_json(path: Path, data: dict) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")


def revealed_count(kata_id: str) -> int:
    raw = _load_json(HINTS).get(kata_id, 0)
    return raw if isinstance(raw, int) else 0


def show_hint(kata: Kata, *, reset: bool = False, show_all: bool = False) -> int:
    hints = split_hints((kata.path / "hints.md").read_text(encoding="utf-8"))
    state = _load_json(HINTS)
    if reset:
        state[kata.id] = 0
        _save_json(HINTS, state)
        print(f"Hints for {kata.key} are closed again.")
        return 0
    count = 3 if show_all else min(3, revealed_count(kata.id) + 1)
    state[kata.id] = count
    _save_json(HINTS, state)
    shown = hints if show_all else [hints[count - 1]]
    label = f"All 3 hints for {kata.key}" if show_all else f"Hint {count} of 3 for {kata.key}"
    print(label)
    print()
    for index, hint in enumerate(shown, start=1 if show_all else count):
        if show_all:
            print(f"Hint {index}")
        print(hint)
        print()
    if count < 3:
        print(f"Next nudge: uv run dojo hint {kata.id}")
    else:
        print("That is the last nudge.")
        print(f"The lesson is {kata.path / 'walkthrough.md'}.")
        print(f"After you read it, blank the sheets with: uv run dojo redo {kata.id}")
    return 0


def sheet_names(lang: str) -> tuple[str, str]:
    if lang == "js":
        return "stub.js", "solution.js"
    if lang == "py":
        return "stub.py", "solution.py"
    raise ValueError(f"Unknown language {lang!r}")


def _as_utc(moment: datetime) -> datetime:
    if moment.tzinfo is None:
        return moment.replace(tzinfo=timezone.utc)
    return moment.astimezone(timezone.utc)


def utc_stamp(moment: datetime) -> str:
    return _as_utc(moment).replace(microsecond=0).isoformat()


def parse_archive_name(name: str) -> tuple[str, str, str] | None:
    if "/" in name or "\\" in name or "\x00" in name:
        return None
    match = _ARCHIVE_NAME.fullmatch(name)
    if match is None:
        return None
    return match.group(1), match.group(2), match.group(4)


def _collision_index(name: str) -> int:
    match = _ARCHIVE_NAME.fullmatch(name)
    if match is None or match.group(3) is None:
        return 1
    return int(match.group(3))


def _attempt_sort_key(record: dict) -> tuple[str, int, str]:
    name = str(record.get("file", ""))
    return (str(record.get("at", "")), _collision_index(name), name)


def parse_moment(value: str) -> datetime | None:
    try:
        if re.fullmatch(r"\d{8}T\d{6}Z", value):
            return datetime.strptime(value, "%Y%m%dT%H%M%SZ").replace(tzinfo=timezone.utc)
        parsed = datetime.fromisoformat(value.replace("Z", "+00:00"))
    except ValueError:
        return None
    if parsed.tzinfo is None:
        parsed = parsed.replace(tzinfo=timezone.utc)
    return parsed.astimezone(timezone.utc)


def format_when(value: str, *, utc: bool = True) -> str:
    moment = parse_moment(value)
    if moment is None:
        return value
    text = moment.strftime("%Y-%m-%d %H:%M")
    return f"{text} UTC" if utc else text


def _read_attempt_log() -> list[dict]:
    if not ATTEMPTS_LOG.exists():
        return []
    records = []
    for line in ATTEMPTS_LOG.read_text(encoding="utf-8").splitlines():
        if not line.strip():
            continue
        try:
            record = json.loads(line)
        except json.JSONDecodeError:
            continue
        if not isinstance(record, dict):
            continue
        if not isinstance(record.get("file"), str) or not isinstance(record.get("kata"), str):
            continue
        if record.get("lang") not in ("py", "js") or not isinstance(record.get("at"), str):
            continue
        records.append(record)
    return records


def _append_attempts(records: list[dict]) -> None:
    if not records:
        return
    ATTEMPTS_LOG.parent.mkdir(parents=True, exist_ok=True)
    with ATTEMPTS_LOG.open("a", encoding="utf-8") as handle:
        for record in records:
            handle.write(json.dumps(record) + "\n")


def load_attempt_records() -> list[dict]:
    records = _read_attempt_log()
    known = {record["file"] for record in records}
    fresh: list[dict] = []
    if ATTEMPTS.is_dir():
        for path in sorted(ATTEMPTS.iterdir()):
            if not path.is_file() or path.name in known:
                continue
            parsed = parse_archive_name(path.name)
            if parsed is None:
                continue
            kata_id, stamp, lang = parsed
            moment = parse_moment(stamp)
            if moment is None:
                continue
            fresh.append(
                {
                    "kata": kata_id,
                    "lang": lang,
                    "at": utc_stamp(moment),
                    "file": path.name,
                }
            )
    if fresh:
        _append_attempts(fresh)
        records.extend(fresh)
    records.sort(key=_attempt_sort_key)
    return records


def archived_sheet(name: str) -> Path | None:
    if parse_archive_name(name) is None:
        return None
    path = (ATTEMPTS / name).resolve()
    if path.parent != ATTEMPTS.resolve() or not path.is_file():
        return None
    return path


def open_drill_minutes(kata_id: str, lang: str, now: datetime) -> float | None:
    session = load_session()
    if session.get("timed") is False or session.get("lang", "py") != lang:
        return None
    ids = session.get("kata_ids")
    started_at = session.get("started_at")
    if not isinstance(ids, list) or kata_id not in {str(item) for item in ids}:
        return None
    if not isinstance(started_at, str):
        return None
    return round(_elapsed_minutes(started_at, now), 2)


def _archive_path(kata_id: str, moment: datetime, suffix: str) -> Path:
    stamp = _as_utc(moment).strftime("%Y%m%dT%H%M%SZ")
    archive = ATTEMPTS / f"{kata_id}-{stamp}{suffix}"
    extra = 2
    while archive.exists():
        archive = ATTEMPTS / f"{kata_id}-{stamp}-{extra}{suffix}"
        extra += 1
    return archive


def redo(
    kata: Kata,
    *,
    now: datetime | None = None,
    lang: str | None = None,
    langs: tuple[str, ...] | None = None,
) -> int:
    if langs is None:
        chosen = ("py", "js") if lang is None else (lang,)
    else:
        chosen = langs
    moment = now or datetime.now(timezone.utc)
    for item in chosen:
        _redo_one(kata, now=moment, lang=item)
    if len(chosen) > 1:
        print(f"Both sheets for {kata.key} are blank.")
    return 0


def _redo_one(kata: Kata, *, now: datetime, lang: str) -> None:
    stub_name, solution_name = sheet_names(lang)
    stub = kata.path / stub_name
    solution = kata.path / solution_name
    current = solution.read_text(encoding="utf-8")
    blank = stub.read_text(encoding="utf-8")
    moment = now
    if current != blank:
        load_attempt_records()
        ATTEMPTS.mkdir(parents=True, exist_ok=True)
        archive = _archive_path(kata.id, moment, stub.suffix)
        archive.write_text(current, encoding="utf-8")
        print(f"Archived the current sheet to {archive}")
        passed = is_passed(load_progress(), kata.id, lang)
        record: dict[str, object] = {
            "kata": kata.id,
            "lang": lang,
            "at": utc_stamp(moment),
            "file": archive.name,
            "passed": passed,
            "hints": revealed_count(kata.id),
        }
        minutes = open_drill_minutes(kata.id, lang, moment)
        if minutes is not None:
            record["minutes"] = minutes
        _append_attempts([record])
        fields: dict[str, object] = {}
        if passed:
            fields[solves_field(lang)] = solve_count(load_progress(), kata.id, lang) + 1
        mark_progress(kata.id, False, lang=lang, **fields)
    else:
        print(f"The {lang} sheet is already blank.")
        mark_progress(kata.id, False, lang=lang)
    solution.write_text(blank, encoding="utf-8")
    state = _load_json(HINTS)
    state[kata.id] = 0
    _save_json(HINTS, state)
    print(f"Restored {solution}")
    print("Hints are closed again.")
    if lang == "py":
        print(f"uv run dojo show {kata.id}")
    else:
        print(f"uv run dojo show {kata.id} --lang {lang}")


def format_attempt_line(index: int, record: dict) -> str:
    parts = [str(index), format_when(str(record.get("at", "")), utc=False)]
    passed = record.get("passed")
    if isinstance(passed, bool):
        parts.append("passed" if passed else "failed")
    hints = record.get("hints")
    if isinstance(hints, int) and not isinstance(hints, bool):
        parts.append("1 hint" if hints == 1 else f"{hints} hints")
    minutes = record.get("minutes")
    if isinstance(minutes, (int, float)) and not isinstance(minutes, bool):
        if float(minutes).is_integer():
            parts.append(f"{int(minutes)} min")
        else:
            parts.append(f"{float(minutes):.1f} min")
    return "  ".join(parts)


def _latest_solved_attempt(attempts: list[dict]) -> str | None:
    latest_passed = None
    latest_unknown = None
    for record in attempts:
        at = record.get("at")
        if not isinstance(at, str):
            continue
        passed = record.get("passed")
        if passed is True:
            latest_passed = at
        elif "passed" not in record:
            latest_unknown = at
    return latest_passed if latest_passed is not None else latest_unknown


def render_last_solved(
    lang: str,
    *,
    solved_at: str | None,
    solves: int,
    attempts: list[dict],
) -> str:
    moment = solved_at or _latest_solved_attempt(attempts)
    if moment is None:
        return "Last solved: never"
    line = f"Last solved: {format_when(moment)}  {lang}"
    if solves > 0:
        word = "solve" if solves == 1 else "solves"
        line += f"  ({solves} {word})"
    return line


def last_solved_line(kata_id: str, lang: str) -> str:
    progress = load_progress()
    attempts = [
        record
        for record in load_attempt_records()
        if record.get("kata") == kata_id and record.get("lang") == lang
    ]
    return render_last_solved(
        lang,
        solved_at=solved_at_value(progress, kata_id, lang),
        solves=solve_count(progress, kata_id, lang),
        attempts=attempts,
    )


def sheet_status(progress: dict[str, dict[str, object]], kata_id: str, lang: str) -> str:
    if is_passed(progress, kata_id, lang) or solve_count(progress, kata_id, lang) > 0:
        return "solved"
    return "open"


def choose_drill(
    katas: list[Kata],
    *,
    pattern: str | None,
    pair: bool,
    kata: Kata | None,
    lang: str = "py",
) -> list[Kata]:
    if kata is not None:
        return [kata]
    progress = load_progress()
    pool = katas
    if pattern:
        needle = pattern.lower()
        pool = [item for item in katas if needle in item.pattern.lower()]
    open_katas = [item for item in pool if sheet_status(progress, item.id, lang) == "open"]
    if not open_katas:
        return []
    count = 2 if pair else 1
    return open_katas[:count]


def drill_budget(chosen: list[Kata], *, timed: bool) -> int | None:
    if not timed:
        return None
    if len(chosen) == 2:
        return min(45, sum(item.minutes for item in chosen))
    return chosen[0].minutes


def clock_line(elapsed: float, *, timed: bool, budget: object) -> str | None:
    if not timed or not isinstance(budget, int):
        return None
    relation = "inside" if elapsed <= budget else "over"
    return f"Time: {elapsed:.1f} min. Budget: {budget} min. You are {relation} the budget."


def start_drill(chosen: list[Kata], *, timed: bool = True, lang: str = "py") -> int:
    if not chosen:
        print("No open kata matches that drill.")
        return 1
    budget = drill_budget(chosen, timed=timed)
    session = {
        "kata_ids": [item.id for item in chosen],
        "started_at": datetime.now(timezone.utc).isoformat(),
        "budget_minutes": budget,
        "timed": timed,
        "lang": lang,
    }
    _save_json(SESSION, session)
    if timed:
        print(f"Drill started. Budget: {budget} min.")
    else:
        print("Drill started. No clock.")
    print(TALK)
    for item in chosen:
        if timed:
            print(f"{item.key}  {item.title}  ({item.pattern}, {item.minutes} min)")
        else:
            print(f"{item.key}  {item.title}  ({item.pattern})")
        print(f"uv run dojo show {item.id}")
    print()
    grade = "uv run dojo grade" if lang == "py" else "uv run dojo grade --lang js"
    print(grade)
    return 0


def _elapsed_minutes(started_at: str, now: datetime) -> float:
    started = datetime.fromisoformat(started_at)
    return (_as_utc(now) - _as_utc(started)).total_seconds() / 60


def load_session() -> dict:
    return _load_json(SESSION)


def record_round(payload: dict) -> None:
    ROUNDS.parent.mkdir(parents=True, exist_ok=True)
    with ROUNDS.open("a", encoding="utf-8") as handle:
        handle.write(json.dumps(payload) + "\n")


def pattern_rows(katas: list[Kata], *, lang: str = "py") -> list[tuple[str, int, int]]:
    progress = load_progress()
    buckets: dict[str, list[Kata]] = {}
    for kata in katas:
        buckets.setdefault(kata.pattern, []).append(kata)
    rows = []
    for pattern in sorted(buckets):
        group = buckets[pattern]
        solved = sum(1 for kata in group if sheet_status(progress, kata.id, lang) == "solved")
        rows.append((pattern, len(group) - solved, solved))
    return rows
