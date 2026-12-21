from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
jump_reach = _kata.jump_reach

def test_examples():
    assert jump_reach([2, 3, 1, 1, 4]) is True
    assert jump_reach([3, 2, 1, 0, 4]) is False
    assert jump_reach([0]) is True
    assert jump_reach([]) is False

def test_zero_blocks():
    assert jump_reach([1, 0, 0]) is False
    assert jump_reach([2, 0, 0]) is True
