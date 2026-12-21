from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
blocked_paths = _kata.blocked_paths

def test_examples_1():
    assert blocked_paths([[0, 0, 0], [0, 1, 0], [0, 0, 0]]) == 2


def test_examples_2():
    assert blocked_paths([[1]]) == 0


def test_examples_3():
    assert blocked_paths([[0]]) == 1

def test_edges():
    grid = [[0, 0], [0, 0]]
    assert blocked_paths(grid) == 2
    assert grid == [[0, 0], [0, 0]]


def test_edges_1():
    assert blocked_paths([[0, 1]]) == 0


def test_edges_2():
    assert blocked_paths([[0, 1], [1, 0]]) == 0
