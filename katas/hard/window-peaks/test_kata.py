from pathlib import Path

from dojo.loader import load_kata

kata = load_kata(Path(__file__).parent)

window_peaks = kata.window_peaks


def test_examples_1():
    assert window_peaks([2, 1, 4, 3], 2) == [2, 4, 4]


def test_examples_2():
    assert window_peaks([4], 1) == [4]


def test_examples_3():
    assert window_peaks([1, 3, 2], 3) == [3]


def test_equals_and_descents_1():
    assert window_peaks([5, 5, 5], 2) == [5, 5]


def test_equals_and_descents_2():
    assert window_peaks([9, 1, 2, 8], 3) == [9, 8]


def test_bad_window():
    import pytest
    with pytest.raises(ValueError):
        window_peaks([1, 2], 0)
    with pytest.raises(ValueError):
        window_peaks([1], 2)
