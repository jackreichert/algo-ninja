from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
short_cover = _kata.short_cover

def test_examples_1():
    assert short_cover([2, 3, 1, 2, 4, 3], 7) == 2


def test_examples_2():
    assert short_cover([1, 1, 1], 4) == 0


def test_examples_3():
    assert short_cover([1, 4, 4], 4) == 1

def test_later_window_is_shorter_1():
    assert short_cover([1, 2, 3, 4], 6) == 2


def test_later_window_is_shorter_2():
    assert short_cover([], 1) == 0
