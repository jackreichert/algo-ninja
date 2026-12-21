from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
shared_slots = _kata.shared_slots

def test_example():
    assert shared_slots([[1, 3], [5, 9]], [[2, 6], [8, 10]]) == [[2, 3], [5, 6], [8, 9]]

def test_shared_endpoint():
    left = [[1, 2]]
    right = [[2, 3]]
    assert shared_slots(left, right) == [[2, 2]]
    assert left == [[1, 2]]
    assert right == [[2, 3]]


def test_shared_endpoint_1():
    assert shared_slots([], [[1, 4]]) == []


def test_shared_endpoint_2():
    assert shared_slots([[1, 10]], [[2, 3], [4, 5]]) == [[2, 3], [4, 5]]
