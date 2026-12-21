"""Internal learning paths keep the public display index and CLI order intact."""
import json
from dataclasses import replace

import pytest

from dojo.catalog import discover, validate, Skills
from dojo.catalog_export import export_catalog
from dojo.ladders import Step, load_ladders, options


def test_snapshot_course_coverage_and_private_tags():
    katas = discover()
    original = {f"{n:02d}" for n in range(1, 201)}
    paths = load_ladders(reversed(katas))
    assert original <= set().union(*paths.values())
    assert all(k.skills.concepts and k.skills.structures and k.skills.techniques
               for k in katas if k.id in original)
    assert {"09", "32"} <= {k.id for k in katas if k.skills.covers("data-structure", "stack")}
    assert export_catalog(katas) == export_catalog([replace(k, skills=Skills()) for k in katas])


def test_review_and_alternate_routes():
    paths = load_ladders()
    assert Step("stacks", "32", "34") in options("33", paths)
    assert Step("queues-and-windows", "10", "35") in options("33", paths)
    assert Step("stacks", None, "33") in options("09", paths, {"14", "32"})
    assert Step("stacks", "33", None) in options("34", paths)
    assert Step("shortest-paths", "53", "84") in options("83", paths)
    assert options("unassigned", paths) == []


@pytest.mark.parametrize("data", [{}, {"empty": []}, {"x": ["01", "01"]},
                                  {"x": ["01", "not-a-kata"]}, {"x": [1, "02"]}])
def test_bad_steps(tmp_path, data):
    path = tmp_path / "paths.json"
    path.write_text(json.dumps(data))
    with pytest.raises(ValueError):
        load_ladders(path=path)


@pytest.mark.parametrize("bad", [None, {}, {"typo": ["stack"]}, {"concepts": []},
                                 {"structures": ["stack", "stack"]}, {"techniques": ["Bad Tag"]}])
def test_bad_skills(tmp_path, bad):
    path = tmp_path / "easy" / "example" / "meta.json"
    path.parent.mkdir(parents=True)
    path.write_text(json.dumps(dict(id="example", slug="example", title="Example",
                                    difficulty="easy", minutes=5, pattern="example", skills=bad)))
    with pytest.raises(ValueError, match="skills"):
        validate(tmp_path)


def test_course_check_distinguishes_optional_gaps_from_invalid_metadata(tmp_path, capsys):
    from dojo.ladders import check_course

    for slug in ("first", "second", "third"):
        meta = tmp_path / "katas" / "easy" / slug / "meta.json"
        meta.parent.mkdir(parents=True)
        data = dict(id=slug, slug=slug, title=slug.title(), difficulty="easy",
                    minutes=5, pattern="example")
        if slug != "third":
            data["skills"] = {"structures": ["stack"]}
        meta.write_text(json.dumps(data))

    path = tmp_path / "lessons" / "idea-ladders.json"
    path.parent.mkdir()
    for step, reason in [("first", "repeated kata"), ("orphan", "unknown kata ID")]:
        path.write_text(json.dumps({"stacks": ["first", step]}))
        assert check_course(tmp_path) == 1
        error = capsys.readouterr().err
        assert str(path) in error and reason in error and "stacks" in error

    path.write_text(json.dumps({"stacks": ["first", "second"]}))
    assert check_course(tmp_path) == 0
    report = capsys.readouterr().out
    assert "katas/easy/third/meta.json (third) has no skills tags" in report
    assert "(third) has no step in lessons/idea-ladders.json" in report
    assert "first" not in report and "second" not in report

    meta.write_text(json.dumps({**data, "skills": {"structures": ["stack", "stack"]}}))
    assert check_course(tmp_path) == 1
    error = capsys.readouterr().err
    assert str(meta) in error and "duplicate skills.structures" in error
