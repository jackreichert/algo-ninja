from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
dungeon_path = _kata.dungeon_path

def test_examples_1():
    assert dungeon_path([[-2, -3, 3], [-5, -10, 1], [10, 30, -5]]) == 7


def test_examples_2():
    assert dungeon_path([[0]]) == 1

def test_edges():
    grid = [[0]]
    assert dungeon_path(grid) == 1
    assert grid == [[0]]


def test_edges_1():
    assert dungeon_path([[-3]]) == 4


def test_edges_2():
    assert dungeon_path([[5]]) == 1


def test_edges_3():
    assert dungeon_path([[-2, -3, 3]]) == 6
