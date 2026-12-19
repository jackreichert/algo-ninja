from pathlib import Path

from dojo.loader import load_kata

kata = load_kata(Path(__file__).parent)
Node = kata.Node
row_bands = kata.row_bands


def test_examples():
    assert row_bands(None) == []
    assert row_bands(Node(7)) == [[7]]
    root = Node(1, Node(2, Node(4), Node(5)), Node(3))
    assert row_bands(root) == [[1], [2, 3], [4, 5]]
    assert root.left.left.value == 4


def test_shapes():
    assert row_bands(Node(1, None, Node(2, None, Node(3)))) == [[1], [2], [3]]
    assert row_bands(Node(1, Node(2, Node(3)), None)) == [[1], [2], [3]]
    root = Node(1, Node(2), Node(3, None, Node(4)))
    assert row_bands(root) == [[1], [2, 3], [4]]


def test_sparse_cousins_stay_in_parent_order():
    root = Node(0, Node(1, None, Node(4)), Node(2, Node(3)))
    assert row_bands(root) == [[0], [1, 2], [4, 3]]
