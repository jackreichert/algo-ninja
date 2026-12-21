"""Kata contributions keep their ids, and invalid additions name the file and field."""

from __future__ import annotations

import json
import shutil
from pathlib import Path

import pytest

from dojo.catalog import ROOT, discover, validate
from dojo.contributions import check, main

TEMPLATE = ROOT / "templates" / "kata"


def _write_meta(root: Path, difficulty: str, slug: str, kata_id: str, order: int | None) -> None:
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


def _place(
    root: Path,
    *,
    difficulty: str = "easy",
    slug: str = "sample-kata",
    kata_id: str = "sample-kata",
    order: int | None = None,
    aliases: list[str] | None = None,
) -> Path:
    folder = root / difficulty / slug
    shutil.copytree(TEMPLATE, folder)
    meta_path = folder / "meta.json"
    meta = json.loads(meta_path.read_text(encoding="utf-8"))
    meta["id"] = kata_id
    meta["slug"] = slug
    meta["difficulty"] = difficulty
    if order is None:
        meta.pop("order", None)
    else:
        meta["order"] = order
    if aliases is None:
        meta.pop("aliases", None)
    else:
        meta["aliases"] = aliases
    meta_path.write_text(json.dumps(meta, indent=2) + "\n", encoding="utf-8")
    return folder


def _study_order(root: Path, first: tuple[str, str, str, int], second: tuple[str, str, str, int]) -> list[str]:
    _write_meta(root, "easy", "alpha", "01", 10)
    _write_meta(root, "medium", "beta", "02", 20)
    _write_meta(root, "hard", "gamma", "03", 30)
    _write_meta(root, *first)
    _write_meta(root, *second)
    return [kata.id for kata in validate(root)]


def test_template_never_appears_in_discover():
    found = discover()
    assert (TEMPLATE / "meta.json").is_file()
    assert all(kata.path != TEMPLATE and TEMPLATE not in kata.path.parents for kata in found)
    assert "sample-kata" not in {kata.id for kata in found}
    with pytest.raises(ValueError, match="does not match its meta"):
        validate(TEMPLATE)


def test_template_copy_passes(tmp_path):
    root = tmp_path / "katas"
    _place(root)
    assert check(root) == []
    assert main([str(root)]) == 0


def test_equal_order_additions_keep_ids_and_cli_study_order(tmp_path, monkeypatch):
    delta = ("easy", "delta-run", "delta-run", 20)
    epsilon = ("medium", "epsilon-run", "epsilon-run", 20)
    left_root = tmp_path / "left"
    right_root = tmp_path / "right"
    left = _study_order(left_root, delta, epsilon)
    right = _study_order(right_root, epsilon, delta)
    assert left == right == ["01", "02", "delta-run", "epsilon-run", "03"]
    monkeypatch.setattr("dojo.catalog.KATAS", left_root)
    assert [kata.id for kata in discover()] == left
    assert [kata_id for kata_id in left if kata_id in {"01", "02", "03"}] == ["01", "02", "03"]


def test_immutable_id_change_names_the_file_and_field(tmp_path):
    base = tmp_path / "base"
    head = tmp_path / "head"
    _place(base, slug="kept", kata_id="01", order=10)
    shutil.copytree(base, head)
    meta_path = head / "easy" / "kept" / "meta.json"
    meta = json.loads(meta_path.read_text(encoding="utf-8"))
    meta["id"] = "99"
    meta_path.write_text(json.dumps(meta, indent=2) + "\n", encoding="utf-8")
    assert check(head, base) == ["katas/easy/kept/meta.json: id: changed from '01' to '99'"]


def test_alias_collision_names_the_file_and_field(tmp_path):
    root = tmp_path / "katas"
    _place(root, difficulty="easy", slug="one", kata_id="01", order=1, aliases=["two"])
    _place(root, difficulty="medium", slug="two", kata_id="02", order=2)
    assert check(root) == [
        "katas/easy/one/meta.json: aliases: lookup token 'two' "
        "is used by 01 and 02 (katas/medium/two/meta.json: slug)"
    ]


def test_lesson_section_names_the_file_and_field(tmp_path):
    root = tmp_path / "katas"
    folder = _place(root)
    lesson = folder / "lesson.md"
    lesson.write_text(lesson.read_text(encoding="utf-8").replace("## Why it matters\n", ""), encoding="utf-8")
    assert check(root) == ["katas/easy/sample-kata/lesson.md: section: missing ## Why it matters"]


def test_missing_file_names_the_file_and_field(tmp_path):
    root = tmp_path / "katas"
    folder = _place(root)
    (folder / "solution.js").unlink()
    assert check(root) == ["katas/easy/sample-kata/solution.js: file: missing"]


def test_nonblank_worksheet_names_the_file_and_field(tmp_path):
    root = tmp_path / "katas"
    folder = _place(root)
    sheet = folder / "solution.py"
    sheet.write_text(sheet.read_text(encoding="utf-8").replace("raise NotImplementedError", "return 0"), encoding="utf-8")
    assert check(root) == ["katas/easy/sample-kata/solution.py: worksheet: not blank"]


def test_lesson_link_inside_the_repo_is_kept(tmp_path):
    repo = tmp_path / "repo"
    (repo / "lessons").mkdir(parents=True)
    (repo / "dojo").mkdir()
    (repo / "lessons" / "the-drill.md").write_text("drill\n", encoding="utf-8")
    catalog = repo / "katas"
    folder = _place(catalog)
    walk = folder / "walkthrough.md"
    walk.write_text(
        walk.read_text(encoding="utf-8") + "\n[The drill](../../../lessons/the-drill.md)\n",
        encoding="utf-8",
    )
    assert check(catalog) == []


def test_broken_link_names_the_file_and_field(tmp_path):
    root = tmp_path / "katas"
    folder = _place(root)
    prompt = folder / "prompt.md"
    prompt.write_text(prompt.read_text(encoding="utf-8") + "\n![Missing](missing.gif)\n", encoding="utf-8")
    assert check(root) == ["katas/easy/sample-kata/prompt.md: link: broken missing.gif"]


def test_undiscovered_test_names_the_file_and_field(tmp_path):
    root = tmp_path / "katas"
    folder = _place(root)
    (folder / "test_kata.py").write_text("def helper():\n    return 1\n", encoding="utf-8")
    assert check(root) == ["katas/easy/sample-kata/test_kata.py: tests: no tests discovered"]


def test_unsupported_adapter_names_the_file_and_field(tmp_path):
    root = tmp_path / "katas"
    folder = _place(root)
    source = (folder / "test_kata.js").read_text(encoding="utf-8")
    (folder / "test_kata.js").write_text('import "node:os";\n' + source, encoding="utf-8")
    faults = check(root)
    assert len(faults) == 1
    assert faults[0].startswith(
        "katas/easy/sample-kata/test_kata.js: adapter: Unsupported JavaScript loader or construct"
    )


def test_guide_and_review_checklist_cover_the_contract():
    guide = (ROOT / "CONTRIBUTING.md").read_text(encoding="utf-8")
    checklist = (ROOT / ".github" / "pull_request_template.md").read_text(encoding="utf-8")
    assert "## System design exercises" in guide
    for heading in (
        "## Coding katas",
        "### Slug",
        "### Metadata",
        "### Difficulty",
        "### Optional order",
        "### Prompt",
        "### Hints",
        "### Walkthrough",
        "### Lesson",
        "### Sheets and stubs",
        "### References and tests",
        "### Local media",
        "### Generated index",
    ):
        assert heading in guide
    assert "templates/kata/" in guide
    for phrase in ("Teaching quality", "contracts match", "edge cases", "Difficulty", "generated index"):
        assert phrase in checklist


def test_workflow_is_read_only_and_does_not_publish():
    text = (ROOT / ".github" / "workflows" / "kata-pr.yml").read_text(encoding="utf-8")
    assert "contents: read" in text
    assert "contents: write" not in text
    assert "pull_request_target" not in text
    assert "${{ secrets" not in text
    assert "id-token" not in text
    assert "persist-credentials: false" in text
    lowered = text.lower()
    for banned in ("pages-deploy", "deploy-pages", "npm publish", "git push", "playwright", "test:e2e"):
        assert banned not in lowered
    assert "test_coverage.py" in text
    assert "coverage.py --artifact web/dist" in text
    assert "DOJO_REFERENCE" in text


def test_cli_rejects_an_unsafe_base_ref():
    assert main(["--base", "one", "--base-ref", "HEAD"]) == 2
    assert main(["--base-ref=-rf"]) == 2
    assert main(["--base-ref", "HEAD..main"]) == 2
