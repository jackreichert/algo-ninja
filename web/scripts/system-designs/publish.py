"""Publish question.md and answers.md pairs for the static reader.

Sibling JSON files are studio material and are not reader content.
Answer text stays in the answer file. The index stores the question title
and its first paragraph only.
"""
from __future__ import annotations

import json
import re
import shutil
import sys
from dataclasses import dataclass
from pathlib import Path

SLUG = re.compile(r"^[a-z0-9-]+$")
LINK = re.compile(r"(!?\[[^\]]*\]\()([^)\s]+)(\))")
LESSON_LINK = re.compile(r"\(principles/([a-z0-9-]+)\.md\)")


class DesignBuildError(ValueError):
    pass


@dataclass(frozen=True)
class Pair:
    slug: str
    question: Path
    answers: Path


def _nested(path: Path, parent: Path) -> bool:
    try:
        path.relative_to(parent)
    except ValueError:
        return False
    return True


def _read(path: Path) -> str:
    try:
        return path.read_text(encoding="utf-8")
    except OSError as error:
        raise DesignBuildError(f"could not read {path.name}") from error


def _pairs(root: Path) -> list[Pair]:
    found = []
    children = sorted((path for path in root.iterdir() if path.is_dir()), key=lambda path: path.name)
    for child in children:
        question = child / "question.md"
        answers = child / "answers.md"
        has_question = question.is_file()
        has_answers = answers.is_file()
        if has_question != has_answers:
            missing = "answers.md" if has_question else "question.md"
            raise DesignBuildError(f"incomplete system-design pair {child.name}: missing {missing}")
        if not has_question:
            continue
        if child.name == "page" or not SLUG.fullmatch(child.name):
            raise DesignBuildError(f"unsafe design slug: {child.name}")
        found.append(Pair(child.name, question, answers))
    if not found:
        raise DesignBuildError("no system-design pairs")
    return found


def _add_page(pages: dict[str, Path], slug: str, path: Path) -> None:
    leaf = slug.rsplit("/", 1)[-1]
    nested = slug.startswith("principles/") and slug.count("/") == 1
    if slug in pages or not SLUG.fullmatch(leaf) or (slug != leaf and not nested):
        raise DesignBuildError(f"unsafe design page: {path.name}")
    pages[slug] = path


def _pages(root: Path) -> dict[str, Path]:
    pages = {}
    for path in sorted(root.glob("*.md")):
        if not path.is_file():
            continue
        _add_page(pages, path.stem.lower(), path)
    lessons = root / "principles"
    if lessons.is_dir():
        for path in sorted(lessons.glob("*.md")):
            if path.is_file():
                _add_page(pages, f"principles/{path.stem.lower()}", path)
    return pages


def _title(markdown: str, label: str) -> str:
    for line in markdown.replace("\r\n", "\n").split("\n"):
        if line.startswith("# "):
            title = line[2:].strip()
            if title:
                return title
    raise DesignBuildError(f"{label} is missing a title")


def _excerpt(markdown: str, label: str) -> str:
    passed_title = False
    paragraph = []
    for line in markdown.replace("\r\n", "\n").split("\n"):
        if not passed_title:
            if line.startswith("# "):
                passed_title = True
            continue
        if not line.strip():
            if paragraph:
                break
            continue
        if line.startswith("#"):
            if paragraph:
                break
            continue
        paragraph.append(line.strip())
    text = " ".join(paragraph)
    text = re.sub(r"\[([^\]]*)\]\([^)\s]+\)", r"\1", text)
    text = text.replace("`", "").replace("*", "")
    text = re.sub(r"\s+", " ", text).strip()
    if not text:
        raise DesignBuildError(f"{label} is missing an excerpt")
    return text


def _href(relative: Path, fragment: str, source_dir: str, slugs: set[str], pages: set[str]) -> str | None:
    parts = relative.parts
    if len(parts) == 2 and parts[1] == "question.md" and parts[0] in slugs:
        return f"/system-design/{parts[0]}"
    if len(parts) == 2 and parts[1] == "answers.md" and parts[0] in slugs:
        if source_dir != parts[0]:
            return f"/system-design/{parts[0]}"
        if not fragment:
            return "#answer"
        anchor = fragment.lower()
        if not SLUG.fullmatch(anchor):
            return "#answer"
        return f"#answer/{anchor}"
    if len(parts) == 2 and parts[0] == "principles" and parts[1].endswith(".md"):
        slug = parts[1][:-3].lower()
        if f"principles/{slug}" in pages:
            return f"/system-design/page/principles/{slug}"
    if len(parts) == 1 and parts[0].endswith(".md"):
        slug = parts[0][:-3].lower()
        if slug in pages:
            return f"/system-design/page/{slug}"
    return None


def _rewrite_line(line: str, source: Path, root: Path, slugs: set[str], pages: set[str]) -> str:
    def replace(match: re.Match) -> str:
        if match.group(0).startswith("!"):
            return match.group(0)
        url = match.group(2)
        if re.match(r"^[a-z][a-z0-9+.-]*:", url, re.IGNORECASE) or url.startswith("#"):
            return match.group(0)
        path_part, _, fragment = url.partition("#")
        if path_part == "":
            return match.group(0)
        target = (source.parent / path_part).resolve()
        try:
            relative = target.relative_to(root)
        except ValueError:
            return match.group(0)
        href = _href(relative, fragment, source.parent.name, slugs, pages)
        if href is None:
            return match.group(0)
        return f"{match.group(1)}{href}{match.group(3)}"

    return LINK.sub(replace, line)


def rewrite_markdown(markdown: str, source: Path, root: Path, slugs: set[str], pages: set[str]) -> str:
    normalized = markdown.replace("\r\n", "\n")
    ending = "\n" if normalized.endswith("\n") else ""
    body = normalized[:-1] if ending else normalized
    fenced = False
    rewritten = []
    for line in body.split("\n"):
        if line.startswith("```"):
            fenced = not fenced
            rewritten.append(line)
            continue
        if fenced:
            rewritten.append(line)
            continue
        rewritten.append(_rewrite_line(line, source, root, slugs, pages))
    return "\n".join(rewritten) + ending


def _lessons(root: Path, titles: dict[str, str]) -> list[dict[str, str]]:
    """Reading order is the first time each lesson is linked from principles.md."""
    index = root / "principles.md"
    if not index.is_file():
        return []
    ordered = []
    seen: set[str] = set()
    fenced = False
    for line in _read(index).replace("\r\n", "\n").split("\n"):
        if line.startswith("```"):
            fenced = not fenced
            continue
        if fenced:
            continue
        for stem in LESSON_LINK.findall(line):
            slug = f"principles/{stem}"
            if slug in seen:
                continue
            title = titles.get(slug)
            if title is None:
                raise DesignBuildError(f"principles.md links a missing lesson: {stem}")
            seen.add(slug)
            ordered.append({"slug": slug, "title": title})
    missing = sorted(slug for slug in titles if slug.startswith("principles/") and slug not in seen)
    if missing:
        raise DesignBuildError(f"lesson is not in the principles reading order: {missing[0].split('/', 1)[1]}")
    return ordered


def _write_text(path: Path, payload: dict) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(payload, ensure_ascii=False) + "\n", encoding="utf-8")


def publish_designs(root: Path, dest: Path) -> int:
    root = root.resolve()
    dest = dest.resolve()
    if not root.is_dir():
        raise DesignBuildError(f"missing system-designs directory: {root}")
    if _nested(dest, root):
        raise DesignBuildError("refusing to write the reader inside the source")
    pairs = _pairs(root)
    pages = _pages(root)
    slugs = {pair.slug for pair in pairs}
    page_slugs = set(pages)
    index_questions = []
    index_pages = []
    questions = []
    answers = []
    page_bodies = []
    for pair in pairs:
        question_raw = _read(pair.question)
        answers_raw = _read(pair.answers)
        question = rewrite_markdown(question_raw, pair.question, root, slugs, page_slugs)
        answer = rewrite_markdown(answers_raw, pair.answers, root, slugs, page_slugs)
        if answers_raw.strip() and answers_raw in question:
            raise DesignBuildError(f"{pair.slug}: answer text leaked into the question")
        index_questions.append({
            "slug": pair.slug,
            "title": _title(question_raw, pair.slug),
            "excerpt": _excerpt(question_raw, pair.slug),
        })
        questions.append((pair.slug, question))
        answers.append((pair.slug, answer, answers_raw))
    for slug in sorted(pages):
        raw = _read(pages[slug])
        body = rewrite_markdown(raw, pages[slug], root, slugs, page_slugs)
        index_pages.append({"slug": slug, "title": _title(raw, slug)})
        page_bodies.append((slug, body))
    titles = {item["slug"]: item["title"] for item in index_pages}
    index = {
        "questions": index_questions,
        "pages": index_pages,
        "lessons": _lessons(root, titles),
    }
    index_blob = json.dumps(index, ensure_ascii=False)
    for slug, _answer, raw in answers:
        if raw.strip() and raw in index_blob:
            raise DesignBuildError(f"{slug}: answer text leaked into the index")
    if dest.exists():
        shutil.rmtree(dest)
    dest.mkdir(parents=True)
    _write_text(dest / "index.json", index)
    for slug, question in questions:
        _write_text(dest / "questions" / f"{slug}.json", {"markdown": question})
    for slug, answer, _raw in answers:
        _write_text(dest / "answers" / f"{slug}.json", {"markdown": answer})
    for slug, body in page_bodies:
        _write_text(dest / "pages" / f"{slug}.json", {"markdown": body})
    _reject_studio_output(dest)
    print(f"system-design pairs: {len(pairs)}", flush=True)
    return len(pairs)


_PRIVATE_NAMES = frozenset({
    "exercise.json",
    "rubric.json",
    "scenarios.json",
    "reference-design.json",
    "outcomes.json",
})


def _reject_studio_output(dest: Path) -> None:
    """Reference files and CI fixtures are not part of the reader build."""
    for path in dest.rglob("*"):
        if path.is_dir() and path.name == "fixtures":
            raise DesignBuildError("refusing to publish studio fixtures")
        if path.is_file() and path.name in _PRIVATE_NAMES:
            raise DesignBuildError(f"refusing to publish studio file {path.name}")


def main(argv: list[str]) -> None:
    try:
        if len(argv) != 3:
            raise DesignBuildError("usage: publish.py ROOT DEST")
        publish_designs(Path(argv[1]), Path(argv[2]))
    except DesignBuildError as error:
        print(error, file=sys.stderr)
        raise SystemExit(1) from None


if __name__ == "__main__":
    main(sys.argv)
