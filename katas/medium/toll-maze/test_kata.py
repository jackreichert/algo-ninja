from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
toll_maze = _kata.toll_maze

def test_examples_1():
    assert toll_maze([[0, 1], [1, 0]]) == 1


def test_examples_2():
    assert toll_maze([[1]]) == 1


def test_examples_3():
    assert toll_maze([[0, 0, 0], [1, 1, 0]]) == 0

def test_start_cell_still_counts_1():
    assert toll_maze([[1, 1, 1], [0, 0, 0]]) == 1


def test_start_cell_still_counts_2():
    assert toll_maze([[0]]) == 0
