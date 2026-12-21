from pathlib import Path

from dojo.loader import load_kata

kata = load_kata(Path(__file__).parent)

lone_signal = kata.lone_signal


def test_examples_1():
    assert lone_signal([7, 3, 5, 3, 7]) == 5


def test_examples_2():
    assert lone_signal([4]) == 4


def test_examples_3():
    assert lone_signal([0, 0, 8]) == 8


def test_negatives_1():
    assert lone_signal([-2, 4, -2]) == 4


def test_negatives_2():
    assert lone_signal([9, 9, 1, 2, 2]) == 1


def test_empty_rejected():
    import pytest
    with pytest.raises(ValueError):
        lone_signal([])
