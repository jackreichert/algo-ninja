"""Internal design paths are separate from kata order and from the public bank."""
import json

import pytest

from dojo.catalog import ROOT
from dojo.ladders import Step, load_design_ladders, options


def test_every_exercise_has_a_path_and_completed_steps_are_skipped():
    ids = {
        json.loads(file.read_text())["id"]
        for file in (ROOT / "system-designs").glob("*/exercise.json")
    }
    paths = load_design_ladders()
    assert set().union(*paths.values()) == ids
    for name, steps in paths.items():
        for index, key in enumerate(steps):
            review = steps[index - 1] if index else None
            assert Step(name, review, None) in options(key, paths, ids)
    assert options("unknown", paths) == []


def test_intersecting_paths_keep_review_and_skip_completed_successors():
    choices = options("slack", load_design_ladders(), {"news-feed", "twitch", "google-drive"})
    assert Step("fan-out", "news-feed", "notifications") in choices
    assert Step("durable-history-and-replay", None, "click-aggregation") in choices


@pytest.mark.parametrize("steps", [
    ["alpha", "beta"], ["alpha", "alpha"], ["alpha", "02-changed"], ["alpha", "missing"],
])
def test_uses_stable_exercise_ids(tmp_path, steps):
    for folder, key in [("01-old", "beta"), ("02-changed", "alpha")]:
        path = tmp_path / "system-designs" / folder / "exercise.json"
        path.parent.mkdir(parents=True)
        path.write_text(json.dumps({"id": key}))
    path = tmp_path / "lessons" / "design-ladders.json"
    path.parent.mkdir()
    path.write_text(json.dumps({"sample": steps}))
    if steps == ["alpha", "beta"]:
        assert load_design_ladders(tmp_path) == {"sample": tuple(steps)}
    else:
        with pytest.raises(ValueError, match=r"design-ladders.json.*sample"):
            load_design_ladders(tmp_path)
