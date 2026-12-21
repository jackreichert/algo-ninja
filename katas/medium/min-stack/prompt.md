# Minimum stack

Build a stack that can report its top value and its smallest stored value. Each report is constant time.

## What a stack is

A stack is a pile. `push` puts a value on top. The last value pushed is the top. `pop` removes that top value and returns it. `top` returns it without removing it.

`minimum` returns the smallest value still in the pile. It does not remove anything. It is not the smallest value you have ever pushed. Once a value has been popped, it no longer counts.

A new stack is empty. `MinStack()` takes no arguments.

Pushing the same number twice stores two copies. Popping once removes one copy. If other copies of that smallest value are still in the pile, the minimum stays. The minimum changes only when every copy of that smallest value is gone.

A larger value on top does not hide a smaller value under it. The minimum is still the smaller one, until that smaller one is popped.

On an empty stack, `pop`, `top`, and `minimum` each raise `ValueError`. After you pop the last value, the stack is empty again. A later push starts fresh. The old minimum is gone.

In JavaScript, throw `Error` for `ValueError`.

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

## Examples

Push `3`, then push `5`. The minimum is `3`. The top is `5`. Push `2`. The minimum is `2`. Pop returns `2`. The minimum is `3` again, and the top is `5`.

A new stack rejects `pop`, `top`, and `minimum`. Push `2`, then push `2` again. The minimum is `2`. Pop returns `2`, and the minimum is still `2`. Pop the other `2`. `minimum` then raises.

Push `4`, then `1`, then `3`, then `1`. The minimum is `1`. Pop returns `1`, and the minimum is still `1`, because the earlier `1` remains. Pop returns `3`, and the minimum is still `1`. Pop returns `1`. The minimum is now `4`.

Push `-5`, then pop it. The stack is empty. Push `9`. The minimum is `9`, not `-5`.

## Constraints

- Each call is O(1) time.

## In the interview

How would you test that removing one of several equal minima leaves the correct minimum? What is the space cost of your design?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 32
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
