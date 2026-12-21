from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
zero_rows = _kata.zero_rows

def test_examples():
    assert zero_rows([[1, 1, 1], [1, 0, 1], [1, 1, 1]]) == [[1, 0, 1], [0, 0, 0], [1, 0, 1]]
    assert zero_rows([[0, 1]]) == [[0, 0]]
    assert zero_rows([]) == []

def test_leaves_the_grid_unchanged():
    grid = [[1, 0], [1, 1]]
    assert zero_rows(grid) == [[0, 0], [1, 0]]
    assert grid == [[1, 0], [1, 1]]

def test_two_zeros_and_a_value_other_than_one():
    assert zero_rows([[0, 1, 1], [1, 1, 0]]) == [[0, 0, 0], [0, 0, 0]]
    grid = [[2, 0], [3, 4]]
    assert zero_rows(grid) == [[0, 0], [3, 0]]
    assert grid == [[2, 0], [3, 4]]
