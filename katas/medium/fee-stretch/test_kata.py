from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
fee_stretch = _kata.fee_stretch

def test_examples_1():
    assert fee_stretch([1, 3, 2, 8, 4, 9], 2) == 8


def test_examples_2():
    assert fee_stretch([1, 3], 3) == 0

def test_empty_prices():
    prices = []
    assert fee_stretch(prices, 1) == 0
    assert prices == []


def test_empty_prices_1():
    assert fee_stretch([5], 0) == 0

def test_three_sales():
    prices = [1, 5, 1, 5, 1, 5]
    assert fee_stretch(prices, 1) == 9
    assert prices == [1, 5, 1, 5, 1, 5]
