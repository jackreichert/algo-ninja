from pathlib import Path

from dojo.loader import load_kata

kata = load_kata(Path(__file__).parent)

strong_circles = kata.strong_circles


def test_examples_1():
    assert strong_circles(4, [[0, 1], [1, 2], [2, 0], [1, 3]]) == [[0, 1, 2], [3]]


def test_examples_2():
    assert strong_circles(1, []) == [[0]]


def test_separate_and_untouched():
    roads = [[2, 0], [0, 2]]
    assert strong_circles(3, roads) == [[0, 2], [1]]
    assert roads == [[2, 0], [0, 2]]


def test_separate_and_untouched_1():
    assert strong_circles(2, []) == [[0], [1]]


def test_bad_roads():
    import pytest

    with pytest.raises(ValueError):
        strong_circles(0, [])
    with pytest.raises(ValueError):
        strong_circles(2, [[0, 9]])


def test_public_example_2():
    assert strong_circles(3, [[2, 0], [0, 2]]) == [[0, 2], [1]]
