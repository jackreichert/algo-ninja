from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
short_cover = _kata.short_cover

def test_examples():
    assert short_cover([2, 3, 1, 2, 4, 3], 7) == 2
    assert short_cover([1, 1, 1], 4) == 0
    assert short_cover([1, 4, 4], 4) == 1

def test_later_window_is_shorter():
    assert short_cover([1, 2, 3, 4], 6) == 2
    assert short_cover([], 1) == 0
