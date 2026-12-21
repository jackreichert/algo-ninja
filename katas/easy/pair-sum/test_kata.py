from pathlib import Path

from dojo.loader import load_kata

pair_sum = load_kata(Path(__file__).parent).pair_sum


def test_example_pairs_1():
    assert pair_sum([2, 7, 11, 15], 9) == [0, 1]


def test_example_pairs_2():
    assert pair_sum([3, 2, 4], 6) == [1, 2]


def test_example_pairs_3():
    assert pair_sum([3, 3], 6) == [0, 1]


def test_missing_pair_and_empty_1():
    assert pair_sum([1, 2, 3], 7) is None


def test_missing_pair_and_empty_2():
    assert pair_sum([], 0) is None


def test_missing_pair_and_empty_3():
    assert pair_sum([5], 10) is None


def test_same_value_needs_two_indexes_1():
    assert pair_sum([5, 5], 10) == [0, 1]


def test_same_value_needs_two_indexes_2():
    assert pair_sum([5, 1, 5], 10) == [0, 2]


def test_earliest_completed_pair_wins_1():
    assert pair_sum([1, 4, 2, 3], 5) == [0, 1]


def test_earliest_completed_pair_wins_2():
    assert pair_sum([1, 8, 8], 9) == [0, 1]


def test_negatives_and_zero_1():
    assert pair_sum([-1, 0, 1], 0) == [0, 2]


def test_negatives_and_zero_2():
    assert pair_sum([0, 0], 0) == [0, 1]


def test_negatives_and_zero_3():
    assert pair_sum([-3, -1, 4], 1) == [0, 2]


def test_does_not_reuse_an_index_1():
    assert pair_sum([4], 8) is None


def test_does_not_reuse_an_index_2():
    assert pair_sum([4, 2], 8) is None


def test_earliest_left_index_for_a_shared_right_index():
    assert pair_sum([2, 2, 5], 7) == [0, 2]


def test_public_example_9():
    assert pair_sum([1, 3, 7, 0, 9], 10) == [1, 2]
