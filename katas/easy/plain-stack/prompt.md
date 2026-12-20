# Plain stack

Implement an initially empty stack of integers using a list. The most recently added value comes out first.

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

- `push(value)` adds one value to the top.
- `pop()` removes and returns the top value.
- `top()` returns the top value without removing it.
- `is_empty()` (`isEmpty()` in JavaScript) returns true exactly when the stack has no values.
- `size()` returns the number of stored values, counting duplicates.

On an empty stack, `pop()` and `top()` raise `ValueError` in Python or throw `Error` in JavaScript.

The tests reject `deque` and `LifoQueue` anywhere in `solution.py` or `solution.js`.

## Examples

Push 1, then 2. Both `top()` and `size()` return 2. The first `pop()` returns 2, leaving 1 on top. The second returns 1, leaving the stack empty.

## Constraints

- Each call is O(1) time.

## In the interview

How would you test that two stacks are independent, even if both contain the same values?

```bash
uv run dojo test 09
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
