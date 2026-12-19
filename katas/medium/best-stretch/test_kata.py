from pathlib import Path

import pytest

from dojo.loader import load_kata

best_stretch = load_kata(Path(__file__).parent).best_stretch


def test_examples():
    assert best_stretch([1, -2, 3, 4, -1]) == 7
    assert best_stretch([-2, -1, -3]) == -1
    assert best_stretch([4]) == 4
    assert best_stretch([5, -1, 2]) == 6


def test_resets_after_a_loss():
    assert best_stretch([2, -5, 3, 1]) == 4
    assert best_stretch([-5, 4, -1, 2, -8, 3]) == 5
    assert best_stretch([1, 2, 3]) == 6


def test_rejects_empty():
    with pytest.raises(ValueError):
        best_stretch([])


def test_best_stretch_crosses_multiple_dips():
    assert best_stretch([-9, 5, -2, 4, -1, 3, -12]) == 9
