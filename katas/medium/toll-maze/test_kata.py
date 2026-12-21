from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
toll_maze = _kata.toll_maze

def test_examples():
    assert toll_maze([[0, 1], [1, 0]]) == 1
    assert toll_maze([[1]]) == 1
    assert toll_maze([[0, 0, 0], [1, 1, 0]]) == 0

def test_start_cell_still_counts():
    assert toll_maze([[1, 1, 1], [0, 0, 0]]) == 1
    assert toll_maze([[0]]) == 0
