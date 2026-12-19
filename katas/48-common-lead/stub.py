"""Worksheet for common-lead. Read prompt.md. Leave walkthrough.md closed until you want the lesson."""

from __future__ import annotations


class Node:
    def __init__(self, value: str, left: Node | None = None, right: Node | None = None):
        self.value = value
        self.left = left
        self.right = right


def common_lead(root: Node | None, a: str, b: str) -> str | None:
    raise NotImplementedError
