from pathlib import Path

import pytest

from dojo.loader import load_kata

count_open_wings = load_kata(Path(__file__).parent).count_open_wings


def test_examples():
    assert count_open_wings([".##", ".#.", "##."]) == 2
    assert count_open_wings([".#", "#."]) == 2
    assert count_open_wings(["..."]) == 1
    assert count_open_wings(["###"]) == 0
    assert count_open_wings([]) == 0


def test_shapes():
    assert count_open_wings(["."]) == 1
    assert count_open_wings(["#"]) == 0
    assert count_open_wings(["", ""]) == 0
    assert count_open_wings([".#.", "#.#", ".#."]) == 5
    assert count_open_wings(["....", "...."]) == 1


def test_does_not_need_to_keep_the_plan_but_leaves_it_readable():
    plan = [".#", "#."]
    assert count_open_wings(plan) == 2
    assert plan == [".#", "#."]


def test_rejects_bad_plans():
    with pytest.raises(ValueError):
        count_open_wings(["..", "."])
    with pytest.raises(ValueError):
        count_open_wings([".x"])


def test_diagonal_checkerboard():
    assert count_open_wings([".#.", "#.#", ".#."]) == 5
