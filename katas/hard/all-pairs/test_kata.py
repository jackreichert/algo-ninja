from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
all_pairs = _kata.all_pairs

def test_examples():
    grid = [[0, 3, None], [None, 0, 1], [None, None, 0]]
    assert all_pairs(grid) == [[0, 3, 4], [None, 0, 1], [None, None, 0]]
    assert grid[0][2] is None

def test_negative_edge():
    grid = [[0, 1, None], [None, 0, -2], [4, None, 0]]
    assert all_pairs(grid) == [[0, 1, -1], [2, 0, -2], [4, 5, 0]]
    assert grid[1][0] is None


def test_public_example_1():
    assert all_pairs([[0, 3, None], [None, 0, 1], [None, None, 0]]) == [[0, 3, 4], [None, 0, 1], [None, None, 0]]
