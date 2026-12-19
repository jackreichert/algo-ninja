# Minimum stack

Build a stack that can also report its current minimum in constant time.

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

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

`push` adds a value. `pop` removes the latest value and returns it. `top` returns the latest value and leaves it in place. `minimum` returns the smallest value still on the stack.

`pop`, `top`, and `minimum` raise `ValueError` when the stack is empty.

## Examples

Push 3, then push 5. The minimum is 3 and the top is 5. Push 2. The minimum is 2. Pop returns 2. The minimum is 3 again and the top is 5.

## Constraints

- Each call is O(1) time.

## In the interview

Compare storing a minimum at every depth with storing only changes to the minimum. Trace two equal minima followed by one pop. What extra information does the second design need?

```bash
uv run dojo test 32
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
