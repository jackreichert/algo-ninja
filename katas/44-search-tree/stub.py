"""Worksheet for search-tree. Read prompt.md. Leave walkthrough.md closed until you want the lesson."""


class SearchTree:
    def insert(self, value: int) -> None:
        raise NotImplementedError

    def contains(self, value: int) -> bool:
        raise NotImplementedError

    def delete(self, value: int) -> None:
        raise NotImplementedError

    def size(self) -> int:
        raise NotImplementedError

    def inorder(self) -> list[int]:
        raise NotImplementedError
