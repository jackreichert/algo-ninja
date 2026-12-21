from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
order_pick = _kata.order_pick

def test_examples():
    assert order_pick([3, 2, 1, 5, 6, 4], 2) == 2
    assert order_pick([3, 2, 3, 1, 2, 4, 5, 5, 6], 4) == 3
    assert order_pick([1], 1) == 1

def test_leaves_the_list_unsorted():
    values = [3, 2, 1, 5, 6, 4]
    assert order_pick(values, 1) == 1
    assert order_pick(values, 6) == 6
    assert values == [3, 2, 1, 5, 6, 4]
