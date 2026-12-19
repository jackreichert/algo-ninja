from pathlib import Path

from dojo.loader import load_kata

kata = load_kata(Path(__file__).parent)

Node = kata.Node
flat_tree = kata.flat_tree
read_flat = kata.read_flat


def _same(left, right):
    if left is None or right is None:
        return left is None and right is None
    return left.value == right.value and _same(left.left, right.left) and _same(left.right, right.right)


def test_examples():
    assert flat_tree(None) == ""
    assert read_flat("") is None
    tree = Node(1, Node(2), Node(3))
    assert flat_tree(tree) == "1,2,#,#,3,#,#"
    assert _same(read_flat("1,2,#,#,3,#,#"), tree)
    assert flat_tree(Node(-2, None, Node(4))) == "-2,#,4,#,#"


def test_round_trip_and_rejects():
    import pytest

    tree = Node(4, Node(5), None)
    assert _same(read_flat(flat_tree(tree)), tree)
    for text in ("1,2", "1,#,#,#", "#", "nope", "1,#"):
        with pytest.raises(ValueError):
            read_flat(text)
