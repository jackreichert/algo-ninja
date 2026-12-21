from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
zigzag_rows = _kata.zigzag_rows

def test_examples_1():
    assert zigzag_rows([3, [9, None, None], [20, [15, None, None], [7, None, None]]]) == [[3], [20, 9], [15, 7]]


def test_examples_2():
    assert zigzag_rows(None) == []


def test_examples_3():
    assert zigzag_rows([1, None, [2, None, [3, None, None]]]) == [[1], [2], [3]]

def test_second_row_reverses():
    root = [1, [2, [4, None, None], [5, None, None]], [3, [6, None, None], [7, None, None]]]
    assert zigzag_rows(root) == [[1], [3, 2], [4, 5, 6, 7]]
