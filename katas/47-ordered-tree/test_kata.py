from pathlib import Path

from dojo.loader import load_kata

kata = load_kata(Path(__file__).parent)
Node = kata.Node
ordered_tree = kata.ordered_tree


def test_examples():
    assert ordered_tree(None) is True
    assert ordered_tree(Node(2)) is True
    valid = Node(8, Node(3, Node(1), Node(6, Node(4), Node(7))), Node(10, None, Node(14)))
    assert ordered_tree(valid) is True
    invalid = Node(5, Node(1), Node(4, Node(3), Node(6)))
    assert ordered_tree(invalid) is False


def test_bounds():
    assert ordered_tree(Node(2, Node(2))) is False
    assert ordered_tree(Node(2, None, Node(2))) is False
    assert ordered_tree(Node(10, Node(5, None, Node(10)))) is False
    assert ordered_tree(Node(10, None, Node(15, Node(10)))) is False
    assert ordered_tree(Node(0, Node(-2), Node(2))) is True
    assert ordered_tree(Node(5, Node(3, None, Node(6)))) is False


def test_right_descendant_violates_root_lower_bound():
    root = Node(10, None, Node(20, Node(15, Node(9))))
    assert ordered_tree(root) is False
