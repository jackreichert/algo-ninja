from pathlib import Path

from dojo.loader import load_kata

kata = load_kata(Path(__file__).parent)

bar_span = kata.bar_span


def test_examples_1():
    assert bar_span([1, 3, 2, 1]) == 4


def test_examples_2():
    assert bar_span([2, 1, 2]) == 3


def test_examples_3():
    assert bar_span([]) == 0


def test_equals_and_zeros_1():
    assert bar_span([2, 2, 2]) == 6


def test_equals_and_zeros_2():
    assert bar_span([0, 0]) == 0


def test_equals_and_zeros_3():
    assert bar_span([4]) == 4


def test_negative_rejected():
    import pytest
    with pytest.raises(ValueError):
        bar_span([1, -1])
