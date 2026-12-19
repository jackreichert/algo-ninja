# Walkthrough: Minimum stack

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

A normal stack, plus the smallest value still on it, and every call is constant time.

### Gotchas

- Keeping one global minimum. After you pop that value, you no longer know the minimum underneath.
- Scanning on `minimum`. It is correct and it is not O(1).
- Returning the stored minimum from `pop`. `pop` returns the value, not the minimum.
- Forgetting the empty checks. `pop`, `top`, and `minimum` raise `ValueError` on an empty stack.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Store the values in a list. `push`, `pop`, and `top` are already O(1). `minimum` scans the list. That scan is the part that fails the bound.

### Insight

Store the value and the minimum of the stack at that moment, as a pair. The minimum of the new stack is the smaller of the new value and the previous minimum. `pop` throws that pair away, so the minimum underneath comes back.

### Walk push 3, push 5, push 2, pop

After 3, the pair is `(3, 3)`. After 5, the pair is `(5, 3)` because 3 is still smaller. After 2, the pair is `(2, 2)`.

Pop returns 2 and uncovers `(5, 3)`. The minimum is 3 again. The top is 5.

A second 2 pushed onto a stack whose minimum is already 2 stores `(2, 2)`. Popping it reveals the older 2.

### Cost

- Time: O(1) for each call.
- Memory: O(n) for n values still on the stack. Each value stores one extra integer.

## 3. The code

Write this version on the sheet.

### Best solution

```python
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
```

This is the same code as `reference.py`.

## Follow-ups

- A queue that reports its minimum. You need the minimum to leave from the front, not the back.
- Pop the minimum from anywhere in the stack. That is a different structure.
- Each call stays O(1). Say what extra memory the pair costs.

## Close the interview

"Each entry stores its value and the minimum of the stack up to that entry. Push writes that pair. Pop drops it. The minimum is always the second field of the top pair."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
