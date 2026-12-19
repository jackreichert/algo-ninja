from pathlib import Path

from dojo.loader import load_kata

kata = load_kata(Path(__file__).parent)
Relay = kata.Relay
has_cycle = kata.has_cycle


def _chain(*values: int) -> Relay | None:
    head: Relay | None = None
    for value in reversed(values):
        head = Relay(value, head)
    return head


def test_no_cycle():
    assert has_cycle(None) is False
    assert has_cycle(Relay(1)) is False
    assert has_cycle(_chain(1, 2, 3)) is False


def test_cycles():
    alone = Relay(1)
    alone.next = alone
    assert has_cycle(alone) is True

    first = Relay(1, Relay(2))
    assert first.next is not None
    first.next.next = first
    assert has_cycle(first) is True

    head = _chain(1, 2, 3, 4)
    assert head is not None and head.next is not None
    tail = head
    while tail.next is not None:
        tail = tail.next
    tail.next = head.next
    assert has_cycle(head) is True


def test_repeated_values_are_not_a_cycle():
    assert has_cycle(_chain(1, 1, 1)) is False


def test_cycle_check_preserves_links():
    first = Relay(5)
    second = Relay(5, first)
    first.next = second
    assert has_cycle(first) is True
    assert first.next is second and second.next is first
