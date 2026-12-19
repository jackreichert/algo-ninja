from pathlib import Path

from dojo.loader import load_kata

plain_search = load_kata(Path(__file__).parent).plain_search


def test_examples():
    assert plain_search([1, 3, 5, 7, 9], 7) == 3
    assert plain_search([1, 3, 5, 7, 9], 2) == -1
    assert plain_search([], 1) == -1
    assert plain_search([4], 4) == 0


def test_ends_and_even_length():
    values = [1, 3, 5, 7, 9]
    assert plain_search(values, 1) == 0
    assert plain_search(values, 9) == 4
    assert plain_search(values, 4) == -1
    assert plain_search([2, 4, 6, 8], 6) == 2
    assert plain_search([2, 4, 6, 8], 8) == 3
    assert plain_search([2, 4], 2) == 0


def test_missing_between_adjacent_values():
    assert plain_search([-1, 1], 0) == -1
