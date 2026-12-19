from pathlib import Path

from dojo.loader import load_kata

warmer_span = load_kata(Path(__file__).parent).warmer_span


def test_examples():
    assert warmer_span([73, 74, 75, 71, 69, 72, 76, 73]) == [1, 1, 4, 2, 1, 1, 0, 0]
    assert warmer_span([30, 40, 50, 60]) == [1, 1, 1, 0]
    assert warmer_span([30, 60, 90]) == [1, 1, 0]
    assert warmer_span([]) == []


def test_equals_do_not_count_as_warmer():
    assert warmer_span([5, 5, 5]) == [0, 0, 0]
    assert warmer_span([5, 4, 5]) == [0, 1, 0]


def test_decreasing_and_single():
    assert warmer_span([9, 8, 7]) == [0, 0, 0]
    assert warmer_span([1]) == [0]
    assert warmer_span([-2, -2, -1]) == [2, 1, 0]


def test_later_jump():
    assert warmer_span([70, 69, 68, 71]) == [3, 2, 1, 0]


def test_equal_peaks_wait_for_a_higher_day():
    assert warmer_span([8, 6, 8, 8, 9]) == [4, 1, 2, 1, 0]
