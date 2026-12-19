from pathlib import Path

from dojo.loader import load_kata

kata = load_kata(Path(__file__).parent)
Node = kata.Node
common_lead = kata.common_lead


def _sample() -> Node:
    return Node(
        "a",
        Node("b", Node("d"), Node("e")),
        Node("c", None, Node("f")),
    )


def test_examples():
    root = _sample()
    assert common_lead(root, "d", "e") == "b"
    assert common_lead(root, "d", "f") == "a"
    assert common_lead(root, "b", "d") == "b"
    assert common_lead(root, "d", "d") == "d"
    assert common_lead(root, "d", "z") is None


def test_order_and_missing():
    root = _sample()
    assert common_lead(root, "e", "d") == "b"
    assert common_lead(root, "f", "c") == "c"
    assert common_lead(root, "z", "y") is None
    assert common_lead(None, "a", "a") is None


def test_single_node_and_deeper_split():
    assert common_lead(Node("a"), "a", "a") == "a"
    root = Node("a", Node("b", Node("c"), Node("d")), Node("e"))
    assert common_lead(root, "c", "d") == "b"
    assert common_lead(root, "c", "e") == "a"


def test_deep_chain():
    root = Node("9999")
    for value in reversed(range(9999)):
        root = Node(str(value), right=root)
    assert common_lead(root, "8000", "9999") == "8000"
