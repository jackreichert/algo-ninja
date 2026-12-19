from pathlib import Path

import pytest

from dojo.loader import load_kata

MinStack = load_kata(Path(__file__).parent).MinStack


def test_example():
    stack = MinStack()
    stack.push(3)
    stack.push(5)
    assert stack.minimum() == 3
    assert stack.top() == 5
    stack.push(2)
    assert stack.minimum() == 2
    assert stack.pop() == 2
    assert stack.minimum() == 3
    assert stack.top() == 5


def test_empty_and_tied_minimum():
    stack = MinStack()
    with pytest.raises(ValueError):
        stack.pop()
    with pytest.raises(ValueError):
        stack.top()
    with pytest.raises(ValueError):
        stack.minimum()
    stack.push(2)
    stack.push(2)
    assert stack.minimum() == 2
    assert stack.pop() == 2
    assert stack.minimum() == 2
    assert stack.pop() == 2
    with pytest.raises(ValueError):
        stack.minimum()


def test_minimum_hides_under_larger_values():
    stack = MinStack()
    stack.push(4)
    stack.push(1)
    stack.push(3)
    stack.push(1)
    assert stack.minimum() == 1
    assert stack.pop() == 1
    assert stack.minimum() == 1
    assert stack.pop() == 3
    assert stack.minimum() == 1
    assert stack.pop() == 1
    assert stack.minimum() == 4


def test_reuse_after_draining():
    stack = MinStack()
    stack.push(-5)
    assert stack.pop() == -5
    stack.push(9)
    assert stack.minimum() == 9
