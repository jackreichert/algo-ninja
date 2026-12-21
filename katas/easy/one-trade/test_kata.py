from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
one_trade = _kata.one_trade

def test_examples():
    assert one_trade([7, 1, 5, 3, 6, 4]) == 5
    assert one_trade([7, 6, 4, 3, 1]) == 0
    assert one_trade([]) == 0

def test_no_later_day():
    assert one_trade([1]) == 0
    assert one_trade([2, 1]) == 0
    assert one_trade([1, 4, 2]) == 3
