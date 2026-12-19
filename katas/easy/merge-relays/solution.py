"""Worksheet for merge-relays. Read prompt.md. Leave walkthrough.md closed until you want the lesson."""

from __future__ import annotations


class Relay:
    def __init__(self, value: int, nxt: Relay | None = None):
        self.value = value
        self.next = nxt


def merge_relays(left: Relay | None, right: Relay | None) -> Relay | None:
    raise NotImplementedError
