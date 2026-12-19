class MinStack:
    def __init__(self) -> None:
        self._items: list[tuple[int, int]] = []

    def push(self, value: int) -> None:
        if not self._items:
            running_min = value
        else:
            _value, previous_min = self._items[-1]
            running_min = min(value, previous_min)
        self._items.append((value, running_min))

    def pop(self) -> int:
        if not self._items:
            raise ValueError("empty")
        value, _running_min = self._items.pop()
        return value

    def top(self) -> int:
        if not self._items:
            raise ValueError("empty")
        value, _running_min = self._items[-1]
        return value

    def minimum(self) -> int:
        if not self._items:
            raise ValueError("empty")
        _value, running_min = self._items[-1]
        return running_min
