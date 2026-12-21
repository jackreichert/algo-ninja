from pathlib import Path

from dojo.loader import load_kata

kata = load_kata(Path(__file__).parent)

thin_schedule = kata.thin_schedule


def test_examples_1():
    assert thin_schedule([(1, 4), (2, 3), (4, 6)]) == 1


def test_examples_2():
    assert thin_schedule([(1, 2), (2, 3)]) == 1


def test_examples_3():
    assert thin_schedule([(1, 2), (3, 4)]) == 0


def test_examples_4():
    assert thin_schedule([]) == 0


def test_unsorted_and_nested_1():
    assert thin_schedule([(5, 6), (1, 2), (2, 3)]) == 1


def test_unsorted_and_nested_2():
    assert thin_schedule([(1, 10), (2, 3), (4, 5)]) == 1


def test_bad_block():
    import pytest
    with pytest.raises(ValueError):
        thin_schedule([(2, 1)])
