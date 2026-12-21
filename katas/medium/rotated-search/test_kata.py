from pathlib import Path

from dojo.loader import load_kata

rotated_search = load_kata(Path(__file__).parent).rotated_search


def test_examples_1():
    assert rotated_search([4, 5, 6, 7, 0, 1, 2], 0) == 4


def test_examples_2():
    assert rotated_search([4, 5, 6, 7, 0, 1, 2], 3) == -1


def test_examples_3():
    assert rotated_search([1, 2, 3, 4], 3) == 2


def test_examples_4():
    assert rotated_search([3, 1], 1) == 1


def test_examples_5():
    assert rotated_search([], 1) == -1


def test_ends_pivot_and_missing():
    versions = [4, 5, 6, 7, 0, 1, 2]
    assert rotated_search(versions, 4) == 0
    assert rotated_search(versions, 2) == 6
    assert rotated_search(versions, 7) == 3


def test_ends_pivot_and_missing_1():
    assert rotated_search([6, 7, 1, 2, 3, 4, 5], 7) == 1


def test_ends_pivot_and_missing_2():
    assert rotated_search([1], 1) == 0


def test_ends_pivot_and_missing_3():
    assert rotated_search([1], 2) == -1


def test_ends_pivot_and_missing_4():
    assert rotated_search([2, 1], 2) == 0


def test_not_rotated_1():
    assert rotated_search([1, 3, 5, 7], 1) == 0


def test_not_rotated_2():
    assert rotated_search([1, 3, 5, 7], 8) == -1


def test_pivot_at_final_index():
    assert rotated_search([2, 3, 4, 5, 1], 1) == 4


def test_public_example_2():
    assert rotated_search([4, 5, 6, 7, 0, 1, 2], 4) == 0


def test_public_example_3():
    assert rotated_search([4, 5, 6, 7, 0, 1, 2], 2) == 6


def test_public_example_4():
    assert rotated_search([4, 5, 6, 7, 0, 1, 2], 7) == 3
