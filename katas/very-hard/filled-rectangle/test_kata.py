from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
filled_rectangle = _kata.filled_rectangle

def test_examples():
    grid = [
        ["1", "0", "1", "0", "0"],
        ["1", "0", "1", "1", "1"],
        ["1", "1", "1", "1", "1"],
        ["1", "0", "0", "1", "0"],
    ]
    assert filled_rectangle(grid) == 6
    assert grid[2] == ["1", "1", "1", "1", "1"]


def test_examples_1():
    assert filled_rectangle([["0"]]) == 0


def test_examples_2():
    assert filled_rectangle([["1", "1"], ["1", "1"]]) == 4

def test_edges_1():
    assert filled_rectangle([]) == 0


def test_edges_2():
    assert filled_rectangle([["1", "0"], ["1", "0"]]) == 2


def test_edges_3():
    assert filled_rectangle([["1", "1", "1"]]) == 3


def test_public_example_1():
    assert filled_rectangle([['1', '0', '1', '0', '0'], ['1', '0', '1', '1', '1'], ['1', '1', '1', '1', '1'], ['1', '0', '0', '1', '0']]) == 6
