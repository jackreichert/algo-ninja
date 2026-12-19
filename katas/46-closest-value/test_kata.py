from pathlib import Path

from dojo.loader import load_kata

kata = load_kata(Path(__file__).parent)
Node = kata.Node
closest_value = kata.closest_value


def _sample() -> Node:
    return Node(10, Node(4, Node(2), Node(6)), Node(15, None, Node(22)))


def test_examples():
    root = _sample()
    assert closest_value(root, 12) == 10
    assert closest_value(root, 7) == 6
    assert closest_value(root, 16) == 15
    assert closest_value(None, 1) is None


def test_exact_and_tie():
    assert closest_value(_sample(), 6) == 6
    assert closest_value(_sample(), 2) == 2
    tie = Node(14, Node(10), None)
    assert closest_value(tie, 12) == 10
    assert closest_value(Node(3), 100) == 3


def test_prefer_smaller_ancestor_over_equally_close_leaf():
    assert closest_value(Node(-8, None, Node(-2)), -5) == -8
