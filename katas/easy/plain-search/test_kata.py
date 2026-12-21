from pathlib import Path

from dojo.loader import load_kata

plain_search = load_kata(Path(__file__).parent).plain_search


def test_examples_1():
    assert plain_search([1, 3, 5, 7, 9], 7) == 3


def test_examples_2():
    assert plain_search([1, 3, 5, 7, 9], 2) == -1


def test_examples_3():
    assert plain_search([], 1) == -1


def test_examples_4():
    assert plain_search([4], 4) == 0


def test_ends_and_even_length():
    values = [1, 3, 5, 7, 9]
    assert plain_search(values, 1) == 0
    assert plain_search(values, 9) == 4
    assert plain_search(values, 4) == -1


def test_ends_and_even_length_1():
    assert plain_search([2, 4, 6, 8], 6) == 2


def test_ends_and_even_length_2():
    assert plain_search([2, 4, 6, 8], 8) == 3


def test_ends_and_even_length_3():
    assert plain_search([2, 4], 2) == 0


def test_missing_between_adjacent_values():
    assert plain_search([-1, 1], 0) == -1


def test_public_example_2():
    assert plain_search([1, 3, 5, 7, 9], 1) == 0


def test_public_example_3():
    assert plain_search([1, 3, 5, 7, 9], 9) == 4


def test_public_example_5():
    assert plain_search([1, 3, 5, 7, 9], 4) == -1
