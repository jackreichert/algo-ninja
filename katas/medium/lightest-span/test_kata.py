from pathlib import Path

from dojo.loader import load_kata

kata = load_kata(Path(__file__).parent)

lightest_span = kata.lightest_span


def test_examples_1():
    assert lightest_span(3, [[0, 1, 1], [1, 2, 2], [0, 2, 9]]) == 3


def test_examples_2():
    assert lightest_span(2, []) is None


def test_examples_3():
    assert lightest_span(1, []) == 0


def test_ties_and_negative():
    roads = [[0, 1, 1], [1, 2, 1], [0, 2, 1]]
    assert lightest_span(3, roads) == 2
    assert roads[0] == [0, 1, 1]


def test_ties_and_negative_1():
    assert lightest_span(2, [[0, 1, -4]]) == -4


def test_ties_and_negative_2():
    assert lightest_span(3, [[0, 1, 5]]) is None


def test_bad_roads():
    import pytest

    with pytest.raises(ValueError):
        lightest_span(0, [])
    with pytest.raises(ValueError):
        lightest_span(2, [[0, 3, 1]])


def test_public_example_4():
    assert lightest_span(3, [[0, 1, 1], [1, 2, 1], [0, 2, 1]]) == 2
