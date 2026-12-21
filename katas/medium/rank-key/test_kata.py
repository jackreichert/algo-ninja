from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
rank_key = _kata.rank_key

def test_examples():
    tree = [3, [1, None, [2, None, None]], [4, None, None]]
    assert rank_key(tree, 1) == 1
    assert rank_key(tree, 3) == 3
    assert tree[0] == 3

def test_later_ranks():
    tree = [3, [1, None, [2, None, None]], [4, None, None]]
    assert rank_key(tree, 2) == 2
    assert rank_key(tree, 4) == 4


def test_later_ranks_1():
    assert rank_key([8, None, None], 1) == 8


def test_public_example_1():
    assert rank_key([3, [1, None, [2, None, None]], [4, None, None]], 1) == 1


def test_public_example_2():
    assert rank_key([3, [1, None, [2, None, None]], [4, None, None]], 3) == 3
