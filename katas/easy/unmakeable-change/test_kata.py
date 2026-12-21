from pathlib import Path

import pytest

from dojo.loader import load_kata

unmakeable_change = load_kata(Path(__file__).parent).unmakeable_change


def test_examples_1():
    assert unmakeable_change([1, 2, 5]) == 4


def test_examples_2():
    assert unmakeable_change([1, 1, 1, 1]) == 5


def test_examples_3():
    assert unmakeable_change([2]) == 1


def test_examples_4():
    assert unmakeable_change([]) == 1


def test_unsorted_and_a_long_run_1():
    assert unmakeable_change([5, 1, 1, 1, 2]) == 11


def test_unsorted_and_a_long_run_2():
    assert unmakeable_change([1, 1, 3]) == 6


def test_unsorted_and_a_long_run_3():
    assert unmakeable_change([1, 3]) == 2


def test_unsorted_and_a_long_run_4():
    assert unmakeable_change([6, 4, 5, 1, 2, 3]) == 22


def test_rejects_non_positive():
    with pytest.raises(ValueError):
        unmakeable_change([1, 0])
    with pytest.raises(ValueError):
        unmakeable_change([-1])


def test_gap_after_duplicate_coins():
    assert unmakeable_change([8, 1, 1, 3]) == 6
