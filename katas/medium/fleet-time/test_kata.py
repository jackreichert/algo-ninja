from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
fleet_time = _kata.fleet_time

def test_examples():
    position = [10, 8, 0, 5, 3]
    speed = [2, 4, 1, 1, 3]
    assert fleet_time(12, position, speed) == 3
    assert position == [10, 8, 0, 5, 3]
    assert speed == [2, 4, 1, 1, 3]


def test_examples_1():
    assert fleet_time(10, [3], [3]) == 1


def test_examples_2():
    assert fleet_time(10, [6, 8], [3, 2]) == 2

def test_edges_1():
    assert fleet_time(10, [8, 6], [2, 4]) == 1


def test_edges_2():
    assert fleet_time(10, [0, 2], [1, 1]) == 2


def test_edges_3():
    assert fleet_time(9007199254740990, [0, 1], [3, 3]) == 2


def test_public_example_1():
    assert fleet_time(12, [10, 8, 0, 5, 3], [2, 4, 1, 1, 3]) == 3
