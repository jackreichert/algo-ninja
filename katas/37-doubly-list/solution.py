"""Worksheet for doubly-list. Read prompt.md. Leave walkthrough.md closed until you want the lesson."""


class DoublyList:
    def append(self, value: int) -> None:
        raise NotImplementedError

    def prepend(self, value: int) -> None:
        raise NotImplementedError

    def delete(self, value: int) -> bool:
        raise NotImplementedError

    def to_list(self) -> list[int]:
        raise NotImplementedError

    def to_reversed(self) -> list[int]:
        raise NotImplementedError
