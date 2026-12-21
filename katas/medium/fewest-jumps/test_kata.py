from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
fewest_jumps = _kata.fewest_jumps

def test_examples_1():
    assert fewest_jumps([2, 3, 1, 1, 4]) == 2


def test_examples_2():
    assert fewest_jumps([2, 1]) == 1


def test_examples_3():
    assert fewest_jumps([0]) == 0

def test_window_not_steps_1():
    assert fewest_jumps([3, 1, 1, 1]) == 1


def test_window_not_steps_2():
    assert fewest_jumps([1, 1, 1]) == 2
