import os
from pathlib import Path

import pytest

from dojo.loader import load_kata

RingQueue = load_kata(Path(__file__).parent).RingQueue

def test_is_hand_written():
    if os.environ.get("DOJO_REFERENCE") == "1":
        return
    source = Path(__file__).with_name("solution.py").read_text(encoding="utf-8")
    for banned in ('deque',):
        assert banned not in source, 'Write the ring. The tests reject deque.'

def test_uses_the_structure():
    if os.environ.get("DOJO_REFERENCE") == "1":
        return
    source = Path(__file__).with_name("solution.py").read_text(encoding="utf-8")
    for needle in ('%',):
        assert needle in source, 'Wrap the indexes with the capacity.'


def test_example():
    queue = RingQueue(3)
    assert queue.enqueue(1) is True
    assert queue.enqueue(2) is True
    assert queue.enqueue(3) is True
    assert queue.is_full() is True
    assert queue.enqueue(4) is False
    assert queue.dequeue() == 1
    assert queue.enqueue(4) is True
    assert queue.front() == 2
    assert queue.size() == 3
    assert queue.dequeue() == 2
    assert queue.dequeue() == 3
    assert queue.dequeue() == 4
    assert queue.is_empty() is True


def test_wraps_after_draining():
    queue = RingQueue(1)
    assert queue.enqueue(8) is True
    assert queue.is_full() is True
    assert queue.enqueue(9) is False
    assert queue.front() == 8
    assert queue.dequeue() == 8
    assert queue.is_empty() is True
    with pytest.raises(ValueError):
        queue.front()
    with pytest.raises(ValueError):
        queue.dequeue()
    assert queue.enqueue(9) is True
    assert queue.front() == 9
    assert queue.size() == 1


def test_bad_capacity_and_empty():
    with pytest.raises(ValueError):
        RingQueue(0)
    with pytest.raises(ValueError):
        RingQueue(-2)
    queue = RingQueue(2)
    assert queue.is_empty() is True
    with pytest.raises(ValueError):
        queue.dequeue()


def test_full_single_slot_preserves_front():
    queue = RingQueue(1)
    assert queue.enqueue(0) == True
    assert queue.enqueue(1) == False
    assert queue.front() == 0
    assert queue.dequeue() == 0
    assert queue.enqueue(2) == True
    assert queue.front() == 2
