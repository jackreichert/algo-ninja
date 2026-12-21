from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
cherry_run = _kata.cherry_run

def test_examples_1():
    assert cherry_run([[3, 1, 1], [2, 5, 1], [1, 5, 5], [2, 1, 1]]) == 24


def test_examples_2():
    assert cherry_run([[3, 1, 1], [2, 5, 1], [1, 5, 1], [2, 1, 1]]) == 20


def test_examples_3():
    assert cherry_run([[1]]) == 1


def test_examples_4():
    assert cherry_run([[1, 1], [1, 1]]) == 4

def test_one_column_counts_a_shared_cell_once():
    grid = [[1], [2], [3]]
    assert cherry_run(grid) == 6
    assert grid == [[1], [2], [3]]


def test_one_column_counts_a_shared_cell_once_1():
    assert cherry_run([[1, 0, 0, 3], [0, 0, 0, 3], [0, 0, 3, 3], [9, 0, 3, 3]]) == 22
