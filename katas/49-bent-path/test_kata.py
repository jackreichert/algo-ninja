from pathlib import Path

from dojo.loader import load_kata

kata = load_kata(Path(__file__).parent)

Node = kata.Node
bent_path = kata.bent_path


def test_examples():
    assert bent_path(Node(1, Node(2), Node(3))) == 6
    assert bent_path(Node(-1, Node(-2), None)) == -1
    assert bent_path(None) is None


def test_drop_a_negative_arm():
    assert bent_path(Node(2, Node(-1), Node(-1))) == 2
    assert bent_path(Node(1, Node(5), Node(-4))) == 6
    assert bent_path(Node(-8)) == -8
