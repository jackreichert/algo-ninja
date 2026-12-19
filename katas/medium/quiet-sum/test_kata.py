from pathlib import Path

import pytest

from dojo.loader import load_kata

quiet_sum = load_kata(Path(__file__).parent).quiet_sum


def test_examples():
    assert quiet_sum([2, 7, 9, 3, 1]) == 12
    assert quiet_sum([1, 2]) == 2
    assert quiet_sum([5]) == 5
    assert quiet_sum([]) == 0


def test_skips():
    assert quiet_sum([4, 1, 4]) == 8
    assert quiet_sum([0, 0, 0]) == 0
    assert quiet_sum([2, 1, 1, 2]) == 4
    assert quiet_sum([9, 1, 1, 9]) == 18


def test_rejects_negatives():
    with pytest.raises(ValueError):
        quiet_sum([1, -1, 1])


def test_skip_a_local_maximum():
    assert quiet_sum([6, 10, 6, 0, 5]) == 17
