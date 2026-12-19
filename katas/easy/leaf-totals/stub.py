"""Worksheet for leaf-totals. Read prompt.md. Leave walkthrough.md closed until you want the lesson."""

from __future__ import annotations


class Node:
    def __init__(self, value: int, left: Node | None = None, right: Node | None = None):
        self.value = value
        self.left = left
        self.right = right


def leaf_totals(root: Node | None) -> list[int]:
    raise NotImplementedError
