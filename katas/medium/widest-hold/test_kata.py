from pathlib import Path

from dojo.loader import load_kata

kata = load_kata(Path(__file__).parent)

widest_hold = kata.widest_hold


def test_examples_1():
    assert widest_hold([1, 3, 2, 5, 4]) == 9


def test_examples_2():
    assert widest_hold([2, 1, 2]) == 4


def test_examples_3():
    assert widest_hold([5]) == 0


def test_examples_4():
    assert widest_hold([]) == 0


def test_equals_and_a_tall_middle_1():
    assert widest_hold([4, 9, 4]) == 8


def test_equals_and_a_tall_middle_2():
    assert widest_hold([1, 2, 4, 3]) == 4


def test_negative_rejected():
    import pytest
    with pytest.raises(ValueError):
        widest_hold([1, -1])
