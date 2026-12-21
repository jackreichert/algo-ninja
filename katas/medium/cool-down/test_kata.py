from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
cool_down = _kata.cool_down

def test_examples_1():
    assert cool_down([1, 2, 3, 0, 2]) == 3


def test_examples_2():
    assert cool_down([1]) == 0

def test_single_price_1():
    assert cool_down([]) == 0


def test_single_price_2():
    assert cool_down([2, 1, 4]) == 3
