"""Worksheet for relay-cycle. Read prompt.md. Leave walkthrough.md closed until you want the lesson."""

from __future__ import annotations


class Relay:
    def __init__(self, value: int, nxt: Relay | None = None):
        self.value = value
        self.next = nxt


def has_cycle(head: Relay | None) -> bool:
    raise NotImplementedError
