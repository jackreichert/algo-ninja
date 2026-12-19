from pathlib import Path

from dojo.loader import load_kata

kata = load_kata(Path(__file__).parent)
Node = kata.Node
leaf_totals = kata.leaf_totals


def test_examples():
    assert leaf_totals(None) == []
    assert leaf_totals(Node(4)) == [4]
    root = Node(1, Node(2, Node(4), Node(5)), Node(3))
    assert leaf_totals(root) == [7, 8, 4]
    assert root.right.value == 3


def test_shapes():
    assert leaf_totals(Node(1, None, Node(2, None, Node(-3)))) == [0]
    assert leaf_totals(Node(1, Node(2, Node(3)), None)) == [6]
    assert leaf_totals(Node(-1, Node(-2), Node(5))) == [-3, 4]


def test_different_paths_with_equal_totals():
    root = Node(4, Node(-1), Node(2, None, Node(-3)))
    assert leaf_totals(root) == [3, 3]
    assert leaf_totals(root) == [3, 3]
