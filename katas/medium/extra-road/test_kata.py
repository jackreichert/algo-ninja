import os
from pathlib import Path

import pytest

from dojo.loader import load_kata

extra_road = load_kata(Path(__file__).parent).extra_road


def test_uses_union_find():
    if os.environ.get("DOJO_REFERENCE") == "1":
        return
    source = Path(__file__).with_name("solution.py").read_text(encoding="utf-8")
    assert "parent" in source


def test_examples():
    roads = [[0, 1], [1, 2], [2, 0], [2, 3]]
    assert extra_road(4, roads) == [2, 0]
    assert extra_road(4, roads) is not roads[2]
    assert roads[2] == [2, 0]


def test_examples_1():
    assert extra_road(4, [[0, 1], [1, 2], [0, 2], [2, 3]]) == [0, 2]


def test_examples_2():
    assert extra_road(2, [[0, 1], [0, 1]]) == [0, 1]


def test_examples_3():
    assert extra_road(1, [[0, 0]]) == [0, 0]


def test_invalid():
    with pytest.raises(ValueError):
        extra_road(0, [])
    with pytest.raises(ValueError):
        extra_road(3, [[0, 1], [1, 2]])
    with pytest.raises(ValueError):
        extra_road(2, [[0, 2], [0, 1]])
    with pytest.raises(ValueError):
        extra_road(2, [[0], [0, 1]])


def test_reject_numeric_strings_in_roads():
    with pytest.raises(ValueError):
        extra_road(1, [[0, "0"]])


def test_validate_roads_after_the_first_cycle():
    with pytest.raises(ValueError):
        extra_road(3, [[0, 1], [1, 0], [2, 3]])
    with pytest.raises(ValueError):
        extra_road(4, [[0, 1], [1, 0], [2, 3], [3, 2]])


def test_public_example_1():
    assert extra_road(4, [[0, 1], [1, 2], [2, 0], [2, 3]]) == [2, 0]
