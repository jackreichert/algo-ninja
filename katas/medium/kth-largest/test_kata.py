from pathlib import Path

import pytest

from dojo.loader import load_kata

kth_largest = load_kata(Path(__file__).parent).kth_largest


def test_examples():
    values = [3, 2, 1, 5, 6, 4]
    assert kth_largest(values, 2) == 5
    assert values == [3, 2, 1, 5, 6, 4]
    assert kth_largest(values, 1) == 6
    assert kth_largest(values, 6) == 1
    assert kth_largest([3, 3], 2) == 3


def test_bounds():
    with pytest.raises(ValueError):
        kth_largest([1], 0)
    with pytest.raises(ValueError):
        kth_largest([1], 2)
    with pytest.raises(ValueError):
        kth_largest([], 1)
    assert kth_largest([4], 1) == 4
    assert kth_largest([5, 1, 5], 3) == 1


def test_last_rank_includes_duplicate_minima():
    assert kth_largest([-2, 0, -2, 1], 4) == -2
