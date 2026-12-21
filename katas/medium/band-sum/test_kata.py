from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
band_sum = _kata.band_sum

def test_examples():
    assert band_sum([1, 1, 1], 2) == 2
    assert band_sum([1, 2, 3], 3) == 2
    assert band_sum([], 0) == 0

def test_negatives_can_rejoin():
    values = [1, -1, 1]
    assert band_sum(values, 1) == 3
    assert values == [1, -1, 1]
    assert band_sum([0], 0) == 1
