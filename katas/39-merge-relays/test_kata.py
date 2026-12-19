from __future__ import annotations

from pathlib import Path

from dojo.loader import load_kata

kata = load_kata(Path(__file__).parent)
Relay = kata.Relay
merge_relays = kata.merge_relays


def _nodes(head: Relay | None) -> list[Relay]:
    found: list[Relay] = []
    seen: set[int] = set()
    while head is not None:
        identity = id(head)
        assert identity not in seen
        seen.add(identity)
        found.append(head)
        head = head.next
        if len(found) > 20:
            raise AssertionError("chain did not end")
    return found


def test_examples_keep_the_input_nodes():
    left = Relay(1, Relay(3, Relay(5)))
    right = Relay(2, Relay(2, Relay(4)))
    left_nodes = _nodes(left)
    right_nodes = _nodes(right)
    merged = _nodes(merge_relays(left, right))
    assert [node.value for node in merged] == [1, 2, 2, 3, 4, 5]
    assert merged == [
        left_nodes[0],
        right_nodes[0],
        right_nodes[1],
        left_nodes[1],
        right_nodes[2],
        left_nodes[2],
    ]


def test_equal_values_take_the_left_node():
    left = Relay(1, Relay(2))
    right = Relay(1, Relay(3))
    left_two = left.next
    right_three = right.next
    merged = merge_relays(left, right)
    assert merged is left
    assert merged.next is right
    assert merged.next.next is left_two
    assert merged.next.next.next is right_three
    assert right_three.next is None


def test_empty_sides():
    assert merge_relays(None, None) is None
    only = Relay(4)
    assert merge_relays(only, None) is only
    other = Relay(5, Relay(6))
    assert merge_relays(None, other) is other
    assert [node.value for node in _nodes(other)] == [5, 6]


def test_all_equal_nodes_keep_identity_and_order():
    left = Relay(2, Relay(2))
    right = Relay(2, Relay(2))
    expected = [left, left.next, right, right.next]
    current = merge_relays(left, right)
    for node in expected:
        assert current is node
        current = current.next
    assert current is None
