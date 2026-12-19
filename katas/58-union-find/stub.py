"""Worksheet for union-find. Read prompt.md. Leave walkthrough.md closed until you want the lesson."""


class UnionFind:
    def __init__(self, size: int) -> None:
        raise NotImplementedError

    def find(self, item: int) -> int:
        raise NotImplementedError

    def union(self, left: int, right: int) -> None:
        raise NotImplementedError

    def connected(self, left: int, right: int) -> bool:
        raise NotImplementedError

    def count(self) -> int:
        raise NotImplementedError
