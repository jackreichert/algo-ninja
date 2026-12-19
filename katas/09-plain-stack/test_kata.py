import os
from pathlib import Path

import pytest

from dojo.loader import load_kata

PlainStack = load_kata(Path(__file__).parent).PlainStack


def test_is_hand_written():
    if os.environ.get("DOJO_REFERENCE") == "1":
        return
    source = Path(__file__).with_name("solution.py").read_text(encoding="utf-8")
    for banned in ("deque", "LifoQueue"):
        assert banned not in source, "Write the stack. The tests reject deque and LifoQueue."


def test_example():
    stack = PlainStack()
    stack.push(1)
    stack.push(2)
    assert stack.top() == 2
    assert stack.size() == 2
    assert stack.is_empty() is False
    assert stack.pop() == 2
    assert stack.top() == 1
    assert stack.pop() == 1
    assert stack.is_empty() is True
    assert stack.size() == 0


def test_top_leaves_the_value():
    stack = PlainStack()
    stack.push(7)
    assert stack.top() == 7
    assert stack.top() == 7
    assert stack.size() == 1
    assert stack.pop() == 7


def test_lifo_with_three_values():
    stack = PlainStack()
    stack.push(1)
    stack.push(2)
    stack.push(3)
    assert stack.pop() == 3
    assert stack.pop() == 2
    assert stack.pop() == 1
    assert stack.is_empty() is True


def test_empty_raises_and_push_after_draining():
    stack = PlainStack()
    assert stack.is_empty() is True
    with pytest.raises(ValueError):
        stack.pop()
    with pytest.raises(ValueError):
        stack.top()
    stack.push(4)
    stack.pop()
    stack.push(5)
    stack.push(6)
    assert stack.pop() == 6
    assert stack.size() == 1
    assert stack.top() == 5
