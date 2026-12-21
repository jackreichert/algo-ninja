from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
side_view = _kata.side_view

def test_examples_1():
    assert side_view([1, [2, None, [5, None, None]], [3, None, [4, None, None]]]) == [1, 3, 4]


def test_examples_2():
    assert side_view([1, [2, [4, None, None], None], None]) == [1, 2, 4]


def test_examples_3():
    assert side_view(None) == []

def test_left_child_is_last():
    assert side_view([1, [2, [4, None, None], None], [3, None, None]]) == [1, 3, 4]
