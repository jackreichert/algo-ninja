class PlainStack:
    def __init__(self) -> None:
        self._values: list[int] = []

    def push(self, value: int) -> None:
        self._values.append(value)

    def pop(self) -> int:
        if not self._values:
            raise ValueError("empty")
        # The end of the list is the top. pop(0) returns the oldest value.
        return self._values.pop()

    def top(self) -> int:
        if not self._values:
            raise ValueError("empty")
        # Same end as pop. Index 0 is the bottom.
        return self._values[-1]

    def is_empty(self) -> bool:
        return not self._values

    def size(self) -> int:
        return len(self._values)
