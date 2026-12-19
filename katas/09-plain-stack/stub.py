"""Worksheet for plain-stack. Read prompt.md. Leave walkthrough.md closed until you want the lesson."""


class PlainStack:
    def push(self, value: int) -> None:
        raise NotImplementedError

    def pop(self) -> int:
        raise NotImplementedError

    def top(self) -> int:
        raise NotImplementedError

    def is_empty(self) -> bool:
        raise NotImplementedError

    def size(self) -> int:
        raise NotImplementedError
