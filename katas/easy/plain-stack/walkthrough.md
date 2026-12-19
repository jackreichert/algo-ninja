# Walkthrough: Plain stack

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

A stack on a list. `push` adds. `pop` removes the latest value and returns it. `top` reads that value and leaves it. `is_empty` and `size` report the pile. Every call is constant time.

### Gotchas

- Taking the value off the front. That pile is a queue. Push 1, then 2, and a front pop returns 1.
- `top` that also removes the value. A second `top` then sees a different value, or raises on a one-value stack.
- Missing the empty check. `pop` and `top` raise `ValueError` when the stack is empty.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Store the values in a list and scan for the latest one on every `pop`. The scan is wasted. The latest value is already at one end.

### Insight

The end of the list is the top. `push` appends. `pop` and `top` use that same end. The front of the list is the bottom and stays put.

### Walk push 1, push 2, pop, pop

After 1 the list is `[1]`. After 2 it is `[1, 2]`. The top is 2. Pop returns 2 and leaves `[1]`. Pop returns 1 and leaves `[]`. The next `pop` raises.

### Cost

- Time: O(1) for each call.
- Memory: O(n) for n values still on the stack.

## 3. The code

Write this version on the sheet.

### Best solution

```python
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
```

This is the same code as `reference.py`.

## Follow-ups

- Report the minimum in constant time as well. That is kata 32. Store the minimum with the value.
- A queue on a fixed list, with the head and the tail wrapping around. That is kata 10.
- Two stacks can act as a queue. Push onto one stack. Pop from the other. When the out stack is empty, move the whole in stack over.

## Close the interview

"The end of the list is the top. Push appends there. Pop and top read that same end. An empty stack raises."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
