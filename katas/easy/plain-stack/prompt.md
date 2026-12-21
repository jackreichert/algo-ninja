# Plain stack

Build an empty stack of integers. The value added most recently is the first one that comes back out.

## What you are building

A stack stores integers in a list you control. The top is the value that has been waiting the least time. Push puts a new top on. Pop takes that top off and returns it. The value underneath, if there is one, becomes the new top.

```text
push 1, then 2, then 3

3   <- top
2
1
```

Pop returns `3`, then `2`, then `1`. That order is not numeric order. It is the reverse of the push order.

`top` looks at the top and leaves it there. Calling it twice returns the same value, and the size stays the same.

`size` counts stored values, including duplicates. Two pushes of the same number make a size of 2.

`is_empty` is true only when nothing is stored. A new stack is empty. It is empty again after the last value is popped.

`pop` and `top` on an empty stack raise `ValueError` in Python or throw `Error` in JavaScript. The stack is still empty afterward. A later push starts a new pile.

The tests read `solution.py` and `solution.js`. They reject `deque` and `LifoQueue`. Use a list.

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

`is_empty` is `isEmpty` in JavaScript. Python uses `True` and `False`. JavaScript uses `true` and `false`.

## Examples

Push `1`, then `2`. `top` returns `2`. `size` returns `2`. `is_empty` is false. The first `pop` returns `2`, and `top` is then `1`. The second `pop` returns `1`. `is_empty` is true and `size` is `0`.

Push `7`. `top` returns `7`, then `top` returns `7` again. `size` is still `1`. `pop` returns `7`.

Push `1`, then `2`, then `3`. The pops return `3`, then `2`, then `1`. The stack is empty.

A new stack is empty. `pop` raises. `top` raises. Push `4`, then pop it. Push `5`, then `6`. `pop` returns `6`. `size` is `1`. `top` returns `5`.

## Constraints

- Each call is O(1) time.

## In the interview

How would you test that two stacks are independent, even if both contain the same values?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 09
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
