from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
friend_groups = _kata.friend_groups

def test_examples_1():
    assert friend_groups(5, [[0, 1], [1, 2], [3, 4]]) == 2


def test_examples_2():
    assert friend_groups(4, []) == 4


def test_examples_3():
    assert friend_groups(1, []) == 1

def test_triangle_is_one_group_1():
    assert friend_groups(3, [[0, 1], [1, 2], [0, 2]]) == 1


def test_triangle_is_one_group_2():
    assert friend_groups(0, []) == 0
