from pathlib import Path

import pytest

from dojo.loader import load_kata

fewest_coins = load_kata(Path(__file__).parent).fewest_coins


def test_examples():
    assert fewest_coins(11, [1, 5, 6]) == 2
    assert fewest_coins(3, [2]) is None
    assert fewest_coins(0, [2]) == 0
    assert fewest_coins(0, []) == 0


def test_greedy_is_not_enough():
    assert fewest_coins(6, [1, 3, 4]) == 2
    assert fewest_coins(30, [25, 10, 1]) == 3
    assert fewest_coins(7, [1, 3, 4, 5]) == 2


def test_duplicates_and_impossible():
    assert fewest_coins(4, [1, 1, 3]) == 2
    assert fewest_coins(2, []) is None
    assert fewest_coins(1, [2, 5]) is None


def test_rejects_bad_input():
    with pytest.raises(ValueError):
        fewest_coins(-1, [1])
    with pytest.raises(ValueError):
        fewest_coins(3, [1, 0])


def test_reuse_beats_greedy_with_duplicate_coins():
    assert fewest_coins(8, [5, 4, 4, 1]) == 2


def test_same_coins_different_greedy_outcomes():
    assert fewest_coins(10, [1, 5, 6]) == 2
    assert fewest_coins(11, [1, 5, 6]) == 2


def test_validate_coins_even_for_zero_amount():
    with pytest.raises(ValueError):
        fewest_coins(0, [0])
