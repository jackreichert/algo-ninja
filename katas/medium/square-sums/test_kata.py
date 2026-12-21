from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
square_sums = _kata.square_sums

def test_examples_1():
    assert square_sums(12) == 3


def test_examples_2():
    assert square_sums(13) == 2


def test_examples_3():
    assert square_sums(0) == 0

def test_ones_only_1():
    assert square_sums(1) == 1


def test_ones_only_2():
    assert square_sums(3) == 3
