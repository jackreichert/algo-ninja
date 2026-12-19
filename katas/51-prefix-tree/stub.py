"""Worksheet for prefix-tree. Read prompt.md. Leave walkthrough.md closed until you want the lesson."""


class PrefixTree:
    def insert(self, word: str) -> None:
        raise NotImplementedError

    def contains(self, word: str) -> bool:
        raise NotImplementedError

    def starts_with(self, prefix: str) -> bool:
        raise NotImplementedError
