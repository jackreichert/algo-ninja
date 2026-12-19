"""Worksheet for reverse-relay. Read prompt.md. Leave walkthrough.md closed until you want the lesson."""

from __future__ import annotations


class Relay:
    def __init__(self, value: int, nxt: Relay | None = None):
        self.value = value
        self.next = nxt


def reverse_relay(head: Relay | None) -> Relay | None:
    raise NotImplementedError
