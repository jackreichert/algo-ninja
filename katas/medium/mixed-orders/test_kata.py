from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
mixed_orders = _kata.mixed_orders

def test_examples():
    assert mixed_orders([1, 1, 2]) == [[1, 1, 2], [1, 2, 1], [2, 1, 1]]
    assert mixed_orders([]) == [[]]
    assert mixed_orders([1, 1, 1]) == [[1, 1, 1]]

def test_dictionary_order():
    values = [2, 1, 1]
    assert mixed_orders(values) == [[1, 1, 2], [1, 2, 1], [2, 1, 1]]
    assert values == [2, 1, 1]
