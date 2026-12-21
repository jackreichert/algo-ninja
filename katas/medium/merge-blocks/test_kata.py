from pathlib import Path

import pytest

from dojo.loader import load_kata

merge_blocks = load_kata(Path(__file__).parent).merge_blocks


def test_examples_1():
    assert merge_blocks([(1, 3), (2, 6), (8, 10), (15, 18)]) == [(1, 6), (8, 10), (15, 18)]


def test_examples_2():
    assert merge_blocks([(1, 4), (4, 5)]) == [(1, 5)]


def test_examples_3():
    assert merge_blocks([(1, 4), (0, 4)]) == [(0, 4)]


def test_examples_4():
    assert merge_blocks([]) == []


def test_unsorted_nested_and_disjoint_1():
    assert merge_blocks([(8, 10), (1, 3), (2, 6)]) == [(1, 6), (8, 10)]


def test_unsorted_nested_and_disjoint_2():
    assert merge_blocks([(1, 10), (2, 3), (4, 6)]) == [(1, 10)]


def test_unsorted_nested_and_disjoint_3():
    assert merge_blocks([(5, 6), (1, 2)]) == [(1, 2), (5, 6)]


def test_identical_and_negative_1():
    assert merge_blocks([(1, 1), (1, 1)]) == [(1, 1)]


def test_identical_and_negative_2():
    assert merge_blocks([(-3, -1), (-2, 4), (10, 10)]) == [(-3, 4), (10, 10)]


def test_rejects_a_reversed_block():
    with pytest.raises(ValueError):
        merge_blocks([(2, 1)])
    with pytest.raises(ValueError):
        merge_blocks([(0, 2), (5, 4)])


def test_point_and_touching_chain():
    assert merge_blocks([(4, 4), (2, 4), (1, 2), (4, 6)]) == [(1, 6)]
