"""Worksheet for maybe-set. Read prompt.md. Leave walkthrough.md closed until you want the lesson."""

class MaybeSet:
    def __init__(self, bits: int) -> None:
        raise NotImplementedError

    def add(self, text: str) -> None:
        raise NotImplementedError

    def might_contain(self, text: str) -> bool:
        raise NotImplementedError
