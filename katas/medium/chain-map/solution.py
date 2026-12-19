"""Worksheet for chain-map. Read prompt.md. Leave walkthrough.md closed until you want the lesson."""


class ChainMap:
    def put(self, key: str, value: int) -> None:
        raise NotImplementedError

    def get(self, key: str) -> int:
        raise NotImplementedError

    def delete(self, key: str) -> None:
        raise NotImplementedError

    def has(self, key: str) -> bool:
        raise NotImplementedError

    def size(self) -> int:
        raise NotImplementedError
