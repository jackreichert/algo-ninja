from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
ring_stretch = _kata.ring_stretch

def test_examples():
    assert ring_stretch([5, -3, 5]) == 10
    assert ring_stretch([-2, -3, -1]) == -1
    assert ring_stretch([1]) == 1

def test_wrap_or_whole():
    assert ring_stretch([1, 2, 3]) == 6
    assert ring_stretch([8, -1, 8]) == 16
    values = [-10, 3, 1, -10]
    assert ring_stretch(values) == 4
    assert values == [-10, 3, 1, -10]
