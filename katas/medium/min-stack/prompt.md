# Minimum stack

Build a stack that reports both its top value and its smallest value in constant time.

## Contract

```python
class MinStack:
    def push(self, value: int) -> None: ...
    def pop(self) -> int: ...
    def top(self) -> int: ...
    def minimum(self) -> int: ...
```

```javascript
export class MinStack {
  push(value) {}
  pop() {}
  top() {}
  minimum() {}
}
```

A new stack is empty. Each call to `push(value)` adds one copy of the value on top.

- `pop()` removes and returns the top value.
- `top()` returns the top value without removing it.
- `minimum()` returns the smallest value currently present without changing the stack.

On an empty stack, each of these three operations raises `ValueError`.

In JavaScript, throw `Error` for `ValueError`.

## Examples

Push 3, then push 5. The minimum is 3 and the top is 5. Push 2. The minimum is 2. Pop returns 2. The minimum is 3 again and the top is 5.

## Constraints

- Each call is O(1) time.

## In the interview

How would you test that removing one of several equal minima leaves the correct minimum? What is the space cost of your design?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 32
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
