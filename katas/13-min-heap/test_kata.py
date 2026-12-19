import os
from pathlib import Path

import pytest

from dojo.loader import load_kata

MinHeap = load_kata(Path(__file__).parent).MinHeap

def test_is_hand_written():
    if os.environ.get("DOJO_REFERENCE") == "1":
        return
    source = Path(__file__).with_name("solution.py").read_text(encoding="utf-8")
    for banned in ('heapq', 'sorted(', '.sort('):
        assert banned not in source, 'Write the heap. The tests reject heapq and sorting.'


def test_example():
    heap = MinHeap()
    heap.push(5)
    heap.push(1)
    heap.push(4)
    assert heap.peek() == 1
    assert heap.size() == 3
    assert heap.pop() == 1
    assert heap.pop() == 4
    assert heap.pop() == 5
    assert heap.size() == 0


def test_empty_and_one_value():
    heap = MinHeap()
    assert heap.size() == 0
    with pytest.raises(ValueError):
        heap.pop()
    with pytest.raises(ValueError):
        heap.peek()
    heap.push(4)
    assert heap.peek() == 4
    assert heap.pop() == 4
    with pytest.raises(ValueError):
        heap.pop()


def test_pop_order():
    values = [5, 1, 4, 2, 8, 0, 3, 1, 9, 7]
    heap = MinHeap()
    for value in values:
        heap.push(value)
    assert heap.peek() == 0
    assert [heap.pop() for _ in values] == sorted(values)

    heap.push(3)
    heap.push(2)
    heap.push(1)
    assert heap.pop() == 1
    heap.push(0)
    assert [heap.pop(), heap.pop(), heap.pop()] == [0, 2, 3]


def test_push_after_partial_drain():
    heap = MinHeap()
    heap.push(3)
    heap.push(1)
    assert heap.pop() == 1
    heap.push(-2)
    heap.push(-2)
    assert heap.pop() == -2
    assert heap.peek() == -2
    assert heap.size() == 2
    assert heap.pop() == -2
    assert heap.pop() == 3
