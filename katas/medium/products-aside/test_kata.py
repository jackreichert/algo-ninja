from pathlib import Path

from dojo.loader import load_kata

products_aside = load_kata(Path(__file__).parent).products_aside


def test_examples_1():
    assert products_aside([1, 2, 3, 4]) == [24, 12, 8, 6]


def test_examples_2():
    assert products_aside([0, 1, 2]) == [2, 0, 0]


def test_examples_3():
    assert products_aside([0, 0, 2]) == [0, 0, 0]


def test_examples_4():
    assert products_aside([]) == []


def test_examples_5():
    assert products_aside([7]) == [1]


def test_negatives_and_input_unchanged():
    values = [2, 3, 4]
    assert products_aside(values) == [12, 8, 6]
    assert values == [2, 3, 4]


def test_negatives_and_input_unchanged_1():
    assert products_aside([-1, 2, -3]) == [-6, 3, -2]


def test_zero_with_negative_factors():
    assert products_aside([-2, 0, 3]) == [0, -6, 0]
