# Jump reach

`jumps[i]` is the farthest you may leap forward from index `i`. Return whether index `len(jumps) - 1` is reachable.
An empty list is false. A one-cell list is true, because you are already there. A zero blocks you only when you cannot leap over that index from earlier. Leave `jumps` unchanged.

## Contract

```python
def jump_reach(jumps: list[int]) -> bool:
```

```javascript
export function jumpReach(jumps) {}
```

Write `solution.py` and `solution.js`. In JavaScript, use `true` and `false`.

## Examples

```python
jump_reach([2, 3, 1, 1, 4]) is True
jump_reach([3, 2, 1, 0, 4]) is False
jump_reach([0]) is True
jump_reach([]) is False
```

`[2, 3, 1, 1, 4]` can step from index 0 to index 1, and index 1 can leap to the end. `[3, 2, 1, 0, 4]` can reach the 0 and cannot leave it, so the final 4 stays out of range. `[0]` is already the end.

## Constraints

- Up to `100_000` leaps. Each leap is at least 0.
- One pass is the aim.
- Return a boolean. Do not change `jumps`.

## In the interview

A zero in the middle is not always fatal. What number do you carry forward, and when does an index prove the end is unreachable?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 133
```
