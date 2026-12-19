# Plain stack

Build a stack on a list. The last value pushed is the first value popped.

Bracket match, kata 14, spends this stack.

## Contract

```python
class PlainStack:
    def push(self, value: int) -> None: ...
    def pop(self) -> int: ...
    def top(self) -> int: ...
    def is_empty(self) -> bool: ...
    def size(self) -> int: ...
```

```javascript
export class PlainStack {
  push(value) {}
  pop() {}
  top() {}
  isEmpty() {}
  size() {}
}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

The JavaScript name is `isEmpty`.

`push` adds a value. `pop` removes the latest value and returns it. `top` returns the latest value and leaves it in place. `is_empty` reports whether any value is stored. `size` is how many values are stored.

`pop` and `top` raise `ValueError` when the stack is empty.

The tests read `solution.py` and `solution.js` and reject `deque` and `LifoQueue`.

## Examples

Push 1, then push 2. The top is 2 and the size is 2. Pop returns 2. The top is 1. Pop returns 1. The stack is empty.

## Constraints

- Each call is O(1) time.

## In the interview

`pop` and `top` both read the latest value. What goes wrong if `top` also removes it? Push 1, then 2, and say what a second `top` must return.

```bash
uv run dojo test 09
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
