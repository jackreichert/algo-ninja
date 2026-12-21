from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
life_step = _kata.life_step

def test_example():
    assert life_step([[0, 1, 0], [0, 0, 1], [1, 1, 1], [0, 0, 0]]) == [
        [0, 0, 0],
        [1, 0, 1],
        [0, 1, 1],
        [0, 1, 0],
    ]

def test_lone_cell_dies():
    board = [[1]]
    assert life_step(board) == [[0]]
    assert board == [[1]]


def test_lone_cell_dies_1():
    assert life_step([[1, 1], [1, 1]]) == [[1, 1], [1, 1]]


def test_lone_cell_dies_2():
    assert life_step([]) == []

def test_four_neighbors_dies():
    board = [[1, 1, 1], [1, 1, 1]]
    assert life_step(board) == [[1, 0, 1], [1, 0, 1]]
    assert board == [[1, 1, 1], [1, 1, 1]]
