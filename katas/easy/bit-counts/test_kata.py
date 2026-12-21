from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
bit_counts = _kata.bit_counts

def test_examples_1():
    assert bit_counts(2) == [0, 1, 1]


def test_examples_2():
    assert bit_counts(5) == [0, 1, 1, 2, 1, 2]

def test_zero_1():
    assert bit_counts(0) == [0]


def test_zero_2():
    assert bit_counts(1) == [0, 1]
