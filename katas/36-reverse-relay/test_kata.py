from pathlib import Path

from dojo.loader import load_kata

kata = load_kata(Path(__file__).parent)
Relay = kata.Relay
reverse_relay = kata.reverse_relay


def _values(head: Relay | None) -> list[int]:
    found: list[int] = []
    seen: set[int] = set()
    while head is not None:
        identity = id(head)
        assert identity not in seen
        seen.add(identity)
        found.append(head.value)
        head = head.next
        if len(found) > 20:
            raise AssertionError("chain did not end")
    return found


def test_examples():
    head = Relay(1, Relay(2, Relay(3)))
    assert _values(reverse_relay(head)) == [3, 2, 1]
    assert reverse_relay(None) is None
    single = Relay(1)
    assert reverse_relay(single) is single
    assert _values(single) == [1]


def test_longer_chain_is_the_same_nodes():
    first = Relay(4, Relay(5, Relay(6, Relay(7))))
    nodes = []
    cursor: Relay | None = first
    while cursor is not None:
        nodes.append(cursor)
        cursor = cursor.next
    reversed_head = reverse_relay(first)
    assert reversed_head is nodes[-1]
    assert _values(reversed_head) == [7, 6, 5, 4]


def test_reverse_twice_restores_identity():
    tail = Relay(7)
    head = Relay(7, tail)
    assert reverse_relay(reverse_relay(head)) is head
    assert head.next is tail and tail.next is None
