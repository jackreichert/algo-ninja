from pathlib import Path

import pytest

from dojo.loader import load_kata

min_rooms = load_kata(Path(__file__).parent).min_rooms


def test_examples_1():
    assert min_rooms([(0, 30), (5, 10), (15, 20)]) == 2


def test_examples_2():
    assert min_rooms([(1, 2), (2, 3)]) == 1


def test_examples_3():
    assert min_rooms([(1, 5), (2, 6), (3, 7)]) == 3


def test_examples_4():
    assert min_rooms([]) == 0


def test_nested_unsorted_and_negative_1():
    assert min_rooms([(2, 3), (1, 10)]) == 2


def test_nested_unsorted_and_negative_2():
    assert min_rooms([(7, 10), (2, 4)]) == 1


def test_nested_unsorted_and_negative_3():
    assert min_rooms([(-2, 0), (-1, 1), (0, 2)]) == 2


def test_same_start_and_zero_length_1():
    assert min_rooms([(1, 4), (1, 2), (1, 3)]) == 3


def test_same_start_and_zero_length_2():
    assert min_rooms([(1, 1), (1, 2)]) == 1


def test_same_start_and_zero_length_3():
    assert min_rooms([(5, 5)]) == 1


def test_same_start_and_zero_length_4():
    assert min_rooms([(1, 2), (2, 2), (2, 3)]) == 1


def test_rejects_reversed_range():
    with pytest.raises(ValueError):
        min_rooms([(3, 1)])


def test_zero_length_meetings_at_an_occupied_time():
    assert min_rooms([(0, 5), (2, 4), (2, 2), (2, 2)]) == 2
