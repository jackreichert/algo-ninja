from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
drop_key = _kata.drop_key

def test_examples():
    tree = [5, [3, [2, None, None], [4, None, None]], [6, None, [7, None, None]]]
    assert drop_key(tree, 3) == [5, [4, [2, None, None], None], [6, None, [7, None, None]]]
    assert tree[1][0] == 3


def test_examples_1():
    assert drop_key([1, None, None], 9) == [1, None, None]


def test_examples_2():
    assert drop_key([1, None, [2, None, None]], 1) == [2, None, None]

def test_successor_is_deeper():
    tree = [5, [2, None, None], [8, [6, None, [7, None, None]], None]]
    assert drop_key(tree, 5) == [6, [2, None, None], [8, [7, None, None], None]]


def test_successor_is_deeper_1():
    assert drop_key(None, 1) is None


def test_public_example_1():
    assert drop_key([5, [3, [2, None, None], [4, None, None]], [6, None, [7, None, None]]], 3) == [5, [4, [2, None, None], None], [6, None, [7, None, None]]]
