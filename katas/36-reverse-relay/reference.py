from __future__ import annotations


class Relay:
    def __init__(self, value: int, nxt: Relay | None = None):
        self.value = value
        self.next = nxt


def reverse_relay(head: Relay | None) -> Relay | None:
    previous = None
    current = head
    while current is not None:
        nxt = current.next
        current.next = previous
        previous = current
        current = nxt
    return previous
