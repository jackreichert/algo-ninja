"""Command line for listing katas and running their tests."""

from __future__ import annotations

import argparse
import os
import subprocess
import sys
from datetime import datetime, timezone

from dojo.catalog import (
    ROOT,
    Kata,
    clear_progress,
    discover,
    load_progress,
    mark_progress,
    resolve,
    solved_at_field,
)
from dojo.practice import (
    archived_sheet,
    choose_drill,
    extract_followups,
    format_attempt_line,
    last_solved_line,
    load_attempt_records,
    load_session,
    clock_line,
    pattern_rows,
    record_round,
    redo,
    sheet_status,
    show_hint,
    start_drill,
    utc_stamp,
    _elapsed_minutes,
)


def _add_lang(parser: argparse.ArgumentParser, *, default: str | None = "py") -> None:
    help_text = "Worksheet language. Python is the default."
    if default is None:
        help_text = "Worksheet language. Defaults to the language of the open drill."
    parser.add_argument("--lang", choices=("py", "js"), default=default, help=help_text)


def _add_chart_lang(parser: argparse.ArgumentParser) -> None:
    parser.add_argument(
        "--lang",
        choices=("py", "js"),
        default=None,
        help="Show one language. The default shows Python and JavaScript.",
    )


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        prog="dojo",
        description="Practice interview katas. Tests hit solution.py or solution.js. Lessons and walkthroughs stay closed until you want them.",
    )
    sub = parser.add_subparsers(dest="command", required=True)

    listing = sub.add_parser(
        "list",
        help="Show the kata catalog",
        description="Show the catalog and the solved mark for Python and JavaScript.",
    )
    _add_chart_lang(listing)
    patterns = sub.add_parser(
        "patterns",
        help="Show open and solved counts by pattern and language",
        description="Show open and solved counts for Python and JavaScript.",
    )
    _add_chart_lang(patterns)

    nxt = sub.add_parser("next", help="Show the next open kata")
    nxt.add_argument("--pattern", help="Only katas whose pattern contains this text")
    _add_lang(nxt)

    show = sub.add_parser(
        "show",
        help="Print when you last solved a kata, the paths of its files, then the prompt",
    )
    show.add_argument("kata", help="Id, slug, or id-slug")
    _add_lang(show)

    lesson = sub.add_parser(
        "lesson",
        help="Print the idea lecture for one kata",
        description=(
            "Print the idea lecture for one kata. "
            "The first lines say whether the lecture names the move."
        ),
    )
    lesson.add_argument("kata", help="Id, slug, or id-slug")

    attempts = sub.add_parser("attempts", help="List sheets archived by redo")
    attempts.add_argument("kata", nargs="?", help="Id, slug, or id-slug")
    attempts.add_argument(
        "number",
        nargs="?",
        type=int,
        help="Print this archived sheet, counting from the oldest",
    )
    attempts.add_argument(
        "--lang",
        choices=("py", "js"),
        default=None,
        help="Worksheet language. A named kata defaults to Python. The full list shows both.",
    )

    hint = sub.add_parser("hint", help="Reveal the next nudge. The walkthrough stays closed.")
    hint.add_argument("kata", nargs="?", help="Id, slug, or id-slug. Defaults to the open drill.")
    hint.add_argument("--reset", action="store_true", help="Close the hints again")
    hint.add_argument("--all", action="store_true", help="Reveal all three hints")
    _add_lang(hint)

    redo_cmd = sub.add_parser(
        "redo",
        aliases=["reset"],
        help="Archive your sheets and restore the blank stubs",
        description=(
            "Archive the current sheets and restore the blank stubs. "
            "The default restores Python and JavaScript. "
            "--lang restores one language."
        ),
    )
    redo_cmd.add_argument("kata", help="Id, slug, or id-slug")
    redo_cmd.add_argument(
        "--lang",
        choices=("py", "js"),
        default=None,
        help="Restore one language. The default restores Python and JavaScript.",
    )
    redo_cmd.set_defaults(command="redo")

    clear = sub.add_parser(
        "clear",
        help="Clear the solved mark for one kata",
        description=(
            "Clear the solved mark for one kata. The sheet stays as it is. "
            "The default clears Python and JavaScript. --lang clears one language."
        ),
    )
    clear.add_argument("kata", help="Id, slug, or id-slug")
    clear.add_argument(
        "--lang",
        choices=("py", "js"),
        default=None,
        help="Clear one language. The default clears Python and JavaScript.",
    )
    clear.set_defaults(command="clear")

    drill = sub.add_parser("drill", help="Start a round")
    drill.add_argument("kata", nargs="?", help="Id, slug, or id-slug")
    drill.add_argument("--pair", action="store_true", help="Two open katas. A timed pair is capped at 45 minutes")
    drill.add_argument("--pattern", help="Only katas whose pattern contains this text")
    drill.add_argument("--untimed", action="store_true", help="Same round, with no clock and no budget")
    _add_lang(drill)

    grade = sub.add_parser("grade", help="Test the open drill. A timed drill also reports the clock")
    _add_lang(grade, default=None)

    test = sub.add_parser(
        "test",
        help="Run tests against your worksheet",
        description="Run tests against your worksheet. A pass does not mark the kata solved.",
    )
    test.add_argument("kata", nargs="?", help="Id, slug, or id-slug. Omit to run every kata.")
    _add_lang(test)

    submit = sub.add_parser(
        "submit",
        help="Run the worksheet tests and compare each call with the reference",
        description=(
            "Run the worksheet tests and compare each call with the reference. "
            "A pass marks that language solved. The lesson stays closed."
        ),
    )
    submit.add_argument("kata", nargs="?", help="Id, slug, or id-slug. Omit to run every kata.")
    _add_lang(submit)

    check = sub.add_parser("check", help="Run tests against the reference solutions")
    check.add_argument("kata", nargs="?", help="Id, slug, or id-slug. Omit to check every kata.")
    _add_lang(check)

    args = parser.parse_args(argv)
    katas = discover()
    if not katas:
        print("No katas found.", file=sys.stderr)
        return 1

    if args.command == "list":
        return _list(katas, lang=args.lang)
    if args.command == "patterns":
        return _patterns(katas, lang=args.lang)
    if args.command == "next":
        return _next(katas, pattern=args.pattern, lang=args.lang)
    if args.command == "show":
        return _show(resolve(args.kata, katas), lang=args.lang)
    if args.command == "lesson":
        return _print_lesson(resolve(args.kata, katas))
    if args.command == "attempts":
        return _attempts(katas, token=args.kata, number=args.number, lang=args.lang)
    if args.command == "hint":
        return show_hint(
            _hint_target(args.kata, katas, lang=args.lang),
            reset=args.reset,
            show_all=args.all,
        )
    if args.command == "redo":
        return redo(resolve(args.kata, katas), lang=args.lang)
    if args.command == "clear":
        return _clear(resolve(args.kata, katas), lang=args.lang)
    if args.command == "drill":
        chosen = choose_drill(
            katas,
            pattern=args.pattern,
            pair=args.pair,
            kata=resolve(args.kata, katas) if args.kata else None,
            lang=args.lang,
        )
        return start_drill(chosen, timed=not args.untimed, lang=args.lang)
    if args.command == "grade":
        return _grade(katas, lang=args.lang)
    if args.command == "test":
        chosen = [resolve(args.kata, katas)] if args.kata else katas
        return _run(chosen, reference=False, record=False, lang=args.lang)
    if args.command == "submit":
        chosen = [resolve(args.kata, katas)] if args.kata else katas
        return _run(chosen, reference=False, record=True, lang=args.lang, submit=True)
    if args.command == "check":
        chosen = [resolve(args.kata, katas)] if args.kata else katas
        return _run(chosen, reference=True, record=False, lang=args.lang)
    parser.error(f"Unknown command {args.command}")
    return 2


def _clear(kata: Kata, *, lang: str | None) -> int:
    langs = ("py", "js") if lang is None else (lang,)
    clear_progress(kata.id, langs=langs)
    progress = load_progress()
    py_status = sheet_status(progress, kata.id, "py")
    js_status = sheet_status(progress, kata.id, "js")
    print(f"{kata.key}  py {py_status}  js {js_status}")
    print("The sheet is unchanged.")
    return 0


def _list_widths(katas: list[Kata]) -> tuple[int, int, int, int]:
    id_width = max([4, *(len(kata.id) for kata in katas)])
    slug_width = max([20, *(len(kata.slug) for kata in katas)])
    level_width = max([8, *(len(kata.difficulty) for kata in katas)])
    pattern_width = max([22, *(len(kata.pattern) for kata in katas)])
    return id_width, slug_width, level_width, pattern_width


def _list(katas: list[Kata], *, lang: str | None) -> int:
    progress = load_progress()
    id_width, slug_width, level_width, pattern_width = _list_widths(katas)
    if lang is None:
        print(
            f"{'id':<{id_width}} {'slug':<{slug_width}} {'level':<{level_width}} "
            f"{'min':>4}  {'pattern':<{pattern_width}} {'py':<6} js"
        )
        for kata in katas:
            py_status = sheet_status(progress, kata.id, "py")
            js_status = sheet_status(progress, kata.id, "js")
            print(
                f"{kata.id:<{id_width}} {kata.slug:<{slug_width}} {kata.difficulty:<{level_width}} "
                f"{kata.minutes:>4}  {kata.pattern:<{pattern_width}} {py_status:<6} {js_status}"
            )
    else:
        if lang == "js":
            print("Language: js")
        print(
            f"{'id':<{id_width}} {'slug':<{slug_width}} {'level':<{level_width}} "
            f"{'min':>4}  {'pattern':<{pattern_width}} status"
        )
        for kata in katas:
            status = sheet_status(progress, kata.id, lang)
            print(
                f"{kata.id:<{id_width}} {kata.slug:<{slug_width}} {kata.difficulty:<{level_width}} "
                f"{kata.minutes:>4}  {kata.pattern:<{pattern_width}} {status}"
            )
    print()
    print(f"Start a clock:  uv run dojo drill{_flag(lang)}")
    print(f"No clock:       uv run dojo drill --untimed{_flag(lang)}")
    print(f"Two in 45 min:  uv run dojo drill --pair{_flag(lang)}")
    return 0


def _patterns(katas: list[Kata], *, lang: str | None) -> int:
    if lang is None:
        print(f"{'pattern':<22} {'py open':>7} {'py solved':>9} {'js open':>7} {'js solved':>9}")
        py_rows = pattern_rows(katas, lang="py")
        js_rows = pattern_rows(katas, lang="js")
        for (pattern, py_open, py_solved), (_, js_open, js_solved) in zip(py_rows, js_rows, strict=True):
            print(f"{pattern:<22} {py_open:>7} {py_solved:>9} {js_open:>7} {js_solved:>9}")
        return 0
    if lang == "js":
        print("Language: js")
    print(f"{'pattern':<22} {'open':>5} {'solved':>7}")
    for pattern, open_count, solved in pattern_rows(katas, lang=lang):
        print(f"{pattern:<22} {open_count:>5} {solved:>7}")
    return 0


def _next(katas: list[Kata], *, pattern: str | None = None, lang: str = "py") -> int:
    progress = load_progress()
    pool = katas
    if pattern:
        needle = pattern.lower()
        pool = [kata for kata in katas if needle in kata.pattern.lower()]
        if not pool:
            print(f"No kata has a pattern matching {pattern!r}.")
            return 1
    for kata in pool:
        if sheet_status(progress, kata.id, lang) == "open":
            print(f"Next: {kata.key}  {kata.title}")
            print(f"Pattern: {kata.pattern}  ({kata.difficulty}, {kata.minutes} min)")
            print(kata.path / "prompt.md")
            print()
            print(f"uv run dojo drill {kata.id}{_flag(lang)}")
            return 0
    print("Every kata in that set is marked solved.")
    return 0


def _hint_target(token: str | None, katas: list[Kata], *, lang: str) -> Kata:
    if token:
        return resolve(token, katas)
    session = load_session()
    ids = session.get("kata_ids")
    if isinstance(ids, list) and ids:
        return resolve(str(ids[0]), katas)
    progress = load_progress()
    for kata in katas:
        if sheet_status(progress, kata.id, lang) == "open":
            return kata
    return katas[0]


def _print_lesson(kata: Kata) -> int:
    text = (kata.path / "lesson.md").read_text(encoding="utf-8")
    print(text, end="" if text.endswith("\n") else "\n")
    return 0


def _show(kata: Kata, *, lang: str) -> int:
    print(last_solved_line(kata.id, lang))
    for name in ("prompt.md", "solution.py", "solution.js"):
        print((kata.path / name).resolve())
    print()
    text = (kata.path / "prompt.md").read_text(encoding="utf-8")
    print(text, end="" if text.endswith("\n") else "\n")
    return 0


def _attempt_names(kata: Kata) -> str:
    if kata.id == kata.slug:
        return kata.key
    return f"{kata.id} {kata.slug}"


def _attempts(
    katas: list[Kata],
    *,
    token: str | None,
    number: int | None,
    lang: str | None,
) -> int:
    records = load_attempt_records()
    if token is None:
        langs = (lang,) if lang else ("py", "js")
        if _print_attempt_groups(katas, records, langs):
            return 0
        print("No archived sheets.")
        return 0
    kata = resolve(token, katas)
    chosen = lang or "py"
    rows = [record for record in records if record.get("kata") == kata.id and record.get("lang") == chosen]
    if number is None:
        if not rows:
            print(f"No archived sheets for {kata.key} {chosen}.")
            return 0
        print(f"{_attempt_names(kata)}  {chosen}")
        for index, record in enumerate(rows, start=1):
            print(format_attempt_line(index, record))
        return 0
    if number < 1 or number > len(rows):
        print(f"No sheet {number} for {kata.key} {chosen}.")
        return 1
    name = str(rows[number - 1].get("file", ""))
    path = archived_sheet(name)
    if path is None:
        print(f"Archived sheet {name} is missing.")
        return 1
    text = path.read_text(encoding="utf-8")
    print(text, end="" if text.endswith("\n") else "\n")
    return 0


def _print_attempt_groups(katas: list[Kata], records: list[dict], langs: tuple[str, ...]) -> bool:
    blocks = []
    for kata in katas:
        for lang in langs:
            rows = [
                record
                for record in records
                if record.get("kata") == kata.id and record.get("lang") == lang
            ]
            if not rows:
                continue
            lines = [f"{_attempt_names(kata)}  {lang}"]
            lines.extend(format_attempt_line(index, record) for index, record in enumerate(rows, start=1))
            blocks.append("\n".join(lines))
    if not blocks:
        return False
    print("\n\n".join(blocks))
    return True


def _save_result(kata_id: str, passed: bool, lang: str) -> None:
    if passed:
        mark_progress(
            kata_id,
            True,
            lang=lang,
            **{solved_at_field(lang): utc_stamp(datetime.now(timezone.utc))},
        )
        return
    mark_progress(kata_id, False, lang=lang)


def _flag(lang: str | None) -> str:
    return " --lang js" if lang == "js" else ""


def _sheet(lang: str) -> str:
    return "solution.js" if lang == "js" else "solution.py"


def _child_env(*, reference: bool, submit: bool) -> dict[str, str]:
    env = os.environ.copy()
    if reference:
        env["DOJO_REFERENCE"] = "1"
    else:
        env.pop("DOJO_REFERENCE", None)
    if submit and not reference:
        env["DOJO_SUBMIT"] = "1"
    else:
        env.pop("DOJO_SUBMIT", None)
    return env


def _run(katas: list[Kata], *, reference: bool, record: bool, lang: str, submit: bool = False) -> int:
    env = _child_env(reference=reference, submit=submit)
    if lang == "js":
        command = ["node", "--test", *[str(kata.path / "test_kata.js") for kata in katas]]
    else:
        command = [sys.executable, "-m", "pytest", "-q", *[str(kata.path) for kata in katas]]
    try:
        completed = subprocess.run(command, cwd=ROOT, env=env)
    except FileNotFoundError:
        print("Node 20 or newer is required for --lang js.", file=sys.stderr)
        return 1
    passed = completed.returncode == 0
    if len(katas) == 1:
        if record:
            _save_result(katas[0].id, passed, lang)
        if passed:
            _celebrate(katas[0], solved=record)
        else:
            _failed(katas[0], lang=lang)
    return completed.returncode


def _failed(kata: Kata, lang: str) -> None:
    print()
    print(f"Edit {kata.path / _sheet(lang)}")
    print(f"One nudge, the lesson stays closed: uv run dojo hint {kata.id}")


def _celebrate(kata: Kata, *, solved: bool) -> None:
    print()
    if solved:
        print(f"Solved {kata.key}.")
    followups = extract_followups((kata.path / "walkthrough.md").read_text(encoding="utf-8"))
    if followups:
        print("Answer these out loud before you open the lesson:")
        print()
        print(followups)
        print()
    print(f"Lesson: {kata.path / 'walkthrough.md'}")
    print(f"Blank sheets, when you want the pattern again: uv run dojo redo {kata.id}")


def _grade(katas: list[Kata], lang: str | None) -> int:
    session = load_session()
    if lang is None:
        stored = session.get("lang")
        lang = stored if stored in ("py", "js") else "py"
    ids = session.get("kata_ids")
    started_at = session.get("started_at")
    budget = session.get("budget_minutes")
    timed = session.get("timed", True)
    if not isinstance(timed, bool):
        timed = True
    if not isinstance(ids, list) or not ids or not isinstance(started_at, str):
        print("No drill is open. Start one with: uv run dojo drill")
        return 1
    chosen = [resolve(str(kata_id), katas) for kata_id in ids]
    now = datetime.now(timezone.utc)
    elapsed = _elapsed_minutes(started_at, now)
    exit_code = _run(chosen, reference=False, record=False, lang=lang)
    passed = exit_code == 0
    line = clock_line(elapsed, timed=timed, budget=budget)
    if line:
        print(line)
    elif not timed:
        print("Untimed round. Tests are the grade.")
    record_round(
        {
            "kata_ids": [kata.id for kata in chosen],
            "started_at": started_at,
            "elapsed_minutes": round(elapsed, 2),
            "budget_minutes": budget,
            "timed": timed,
            "lang": lang,
            "passed": passed,
        }
    )
    if not passed and len(chosen) != 1:
        print(f"Stuck: uv run dojo hint {chosen[0].id}")
    return exit_code
