from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
jump_reach = _kata.jump_reach

def test_examples_1():
    assert jump_reach([2, 3, 1, 1, 4]) is True


def test_examples_2():
    assert jump_reach([3, 2, 1, 0, 4]) is False


def test_examples_3():
    assert jump_reach([0]) is True


def test_examples_4():
    assert jump_reach([]) is False

def test_zero_blocks_1():
    assert jump_reach([1, 0, 0]) is False


def test_zero_blocks_2():
    assert jump_reach([2, 0, 0]) is True
