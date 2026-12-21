from pathlib import Path

import pytest

from dojo.loader import load_kata

grid_distance = load_kata(Path(__file__).parent).grid_distance


def test_examples():
    plan = ["S.", ".#", ".E"]
    assert grid_distance(plan) == 3
    assert plan == ["S.", ".#", ".E"]


def test_examples_1():
    assert grid_distance(["S#E"]) is None


def test_examples_2():
    assert grid_distance(["SE"]) == 1


def test_examples_3():
    assert grid_distance(["S.E"]) == 2


def test_routes_1():
    assert grid_distance(["S", "E"]) == 1


def test_routes_2():
    assert grid_distance(["S#", "#E"]) is None


def test_routes_3():
    assert grid_distance(["SE", ".."]) == 1


def test_routes_4():
    assert grid_distance(["S.", "##", ".E"]) is None


def test_invalid():
    for plan in ([], ["S.", "E"], ["SX"], ["SS"], ["EE"], [".."], ["SEE"], [""]):
        with pytest.raises(ValueError):
            grid_distance(plan)


def test_diagonal_exit_behind_walls():
    assert grid_distance(["S#", "#E"]) is None


def test_public_example_1():
    assert grid_distance(['S.', '.#', '.E']) == 3
