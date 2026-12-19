"""Worksheet for singly-list. Read prompt.md. Leave walkthrough.md closed until you want the lesson."""


class SinglyList:
    def append(self, value: int) -> None:
        raise NotImplementedError

    def prepend(self, value: int) -> None:
        raise NotImplementedError

    def delete(self, value: int) -> bool:
        raise NotImplementedError

    def to_list(self) -> list[int]:
        raise NotImplementedError
