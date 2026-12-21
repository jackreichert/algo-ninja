from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
straight_hand = _kata.straight_hand

def test_examples():
    assert straight_hand([1, 2, 3, 6, 2, 3, 4, 7, 8], 3) is True
    assert straight_hand([1, 2, 3, 4, 5], 4) is False
    assert straight_hand([1], 1) is True
    assert straight_hand([1, 1, 2, 2, 3, 3], 2) is False

def test_edges():
    assert straight_hand([], 1) is True
    assert straight_hand([1, 1, 2, 2, 3, 3], 3) is True
    assert straight_hand([1, 2, 3, 4], 2) is True
    hand = [1, 2, 3, 4, 5]
    assert straight_hand(hand, 4) is False
    assert hand == [1, 2, 3, 4, 5]
