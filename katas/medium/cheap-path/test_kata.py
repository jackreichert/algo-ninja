from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
cheap_path = _kata.cheap_path

def test_examples_1():
    assert cheap_path([[1, 3, 1], [1, 5, 1], [4, 2, 1]]) == 7


def test_examples_2():
    assert cheap_path([[2]]) == 2

def test_edges():
    grid = [[1, 3, 1], [1, 5, 1], [4, 2, 1]]
    assert cheap_path(grid) == 7
    assert grid[1] == [1, 5, 1]


def test_edges_1():
    assert cheap_path([[1, 2], [1, 1]]) == 3
