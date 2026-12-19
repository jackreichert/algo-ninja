"""Worksheet for plain-tree. Read prompt.md. Leave walkthrough.md closed until you want the lesson."""

from __future__ import annotations


class PlainTree:
    def __init__(self, value: int) -> None:
        raise NotImplementedError

    def left(self, value: int) -> PlainTree:
        raise NotImplementedError

    def right(self, value: int) -> PlainTree:
        raise NotImplementedError

    def inorder(self) -> list[int]:
        raise NotImplementedError

    def height(self) -> int:
        raise NotImplementedError
