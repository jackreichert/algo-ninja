from pathlib import Path

from dojo.loader import load_kata

kata = load_kata(Path(__file__).parent)

quarter_turn = kata.quarter_turn


def test_examples_1():
    assert quarter_turn([[1, 2], [3, 4]]) == [[3, 1], [4, 2]]


def test_examples_2():
    assert quarter_turn([[5]]) == [[5]]


def test_examples_3():
    assert quarter_turn([]) == []


def test_three_and_untouched():
    original = [[8, 1, 6], [3, 5, 7], [4, 9, 2]]
    assert quarter_turn(original) == [[4, 3, 8], [9, 5, 1], [2, 7, 6]]
    assert original == [[8, 1, 6], [3, 5, 7], [4, 9, 2]]


def test_not_square():
    import pytest
    with pytest.raises(ValueError):
        quarter_turn([[1, 2, 3], [4, 5, 6]])


def test_public_example_4():
    assert quarter_turn([[8, 1, 6], [3, 5, 7], [4, 9, 2]]) == [[4, 3, 8], [9, 5, 1], [2, 7, 6]]
