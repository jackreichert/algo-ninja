from __future__ import annotations


class Relay:
    def __init__(self, value: int, nxt: Relay | None = None):
        self.value = value
        self.next = nxt


def merge_relays(left: Relay | None, right: Relay | None) -> Relay | None:
    dummy = Relay(0)
    tail = dummy
    while left is not None and right is not None:
        # Equal heads take the node from the left chain.
        if left.value <= right.value:
            tail.next = left
            left = left.next
        else:
            tail.next = right
            right = right.next
        tail = tail.next
    tail.next = left if left is not None else right
    return dummy.next
