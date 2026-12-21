from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
bridge_roads = _kata.bridge_roads

def test_examples_1():
    assert bridge_roads(4, [[0, 1], [1, 2], [2, 0], [1, 3]]) == [[1, 3]]


def test_examples_2():
    assert bridge_roads(2, [[0, 1], [0, 1]]) == []

def test_line_and_a_separate_bridge():
    roads = [[2, 1], [1, 0]]
    assert bridge_roads(3, roads) == [[0, 1], [1, 2]]
    assert roads == [[2, 1], [1, 0]]


def test_line_and_a_separate_bridge_1():
    assert bridge_roads(3, [[0, 1], [1, 2]]) == [[0, 1], [1, 2]]


def test_line_and_a_separate_bridge_2():
    assert bridge_roads(5, [[0, 1], [1, 2], [2, 0], [3, 4]]) == [[3, 4]]
