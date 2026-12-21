from pathlib import Path

import pytest

from dojo.loader import load_kata

quiet_sum = load_kata(Path(__file__).parent).quiet_sum


def test_examples_1():
    assert quiet_sum([2, 7, 9, 3, 1]) == 12


def test_examples_2():
    assert quiet_sum([1, 2]) == 2


def test_examples_3():
    assert quiet_sum([5]) == 5


def test_examples_4():
    assert quiet_sum([]) == 0


def test_skips_1():
    assert quiet_sum([4, 1, 4]) == 8


def test_skips_2():
    assert quiet_sum([0, 0, 0]) == 0


def test_skips_3():
    assert quiet_sum([2, 1, 1, 2]) == 4


def test_skips_4():
    assert quiet_sum([9, 1, 1, 9]) == 18


def test_rejects_negatives():
    with pytest.raises(ValueError):
        quiet_sum([1, -1, 1])


def test_skip_a_local_maximum():
    assert quiet_sum([6, 10, 6, 0, 5]) == 17
