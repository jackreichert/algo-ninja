from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
band_median = _kata.band_median

def test_examples_1():
    assert band_median([1, 3, -1, -3, 5, 3, 6, 7], 3) == [1, -1, -1, 3, 5, 6]


def test_examples_2():
    assert band_median([1], 1) == [1]

def test_duplicate_window_1():
    assert band_median([1, 2, 3, 4, 5], 3) == [2, 3, 4]


def test_duplicate_window_2():
    assert band_median([1, 1, 1, 2], 3) == [1, 1]
