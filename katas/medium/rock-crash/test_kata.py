from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
rock_crash = _kata.rock_crash

def test_examples():
    assert rock_crash([5, 10, -5]) == [5, 10]
    assert rock_crash([8, -8]) == []
    assert rock_crash([10, 2, -5]) == [10]
    assert rock_crash([-2, -1, 1, 2]) == [-2, -1, 1, 2]

def test_edges():
    assert rock_crash([-5, 5]) == [-5, 5]
    assert rock_crash([5, -6, 3]) == [-6, 3]
    rocks = [5, 10, -5]
    assert rock_crash(rocks) == [5, 10]
    assert rocks == [5, 10, -5]
