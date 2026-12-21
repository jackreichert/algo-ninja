from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
friend_groups = _kata.friend_groups

def test_examples():
    assert friend_groups(5, [[0, 1], [1, 2], [3, 4]]) == 2
    assert friend_groups(4, []) == 4
    assert friend_groups(1, []) == 1

def test_triangle_is_one_group():
    assert friend_groups(3, [[0, 1], [1, 2], [0, 2]]) == 1
    assert friend_groups(0, []) == 0
