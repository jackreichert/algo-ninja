# Fewest jumps

`jumps[i]` is the farthest you may leap forward from index `i`. Return the fewest leaps that land on the last index.
The last index is reachable. A one-cell list needs 0 leaps, because you are already there. Count leaps, not the number of indexes you pass. Leave `jumps` unchanged.

## Contract

```python
def fewest_jumps(jumps: list[int]) -> int:
```

```javascript
export function fewestJumps(jumps) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
fewest_jumps([2, 3, 1, 1, 4]) == 2
fewest_jumps([2, 1]) == 1
fewest_jumps([0]) == 0
```

`[2, 3, 1, 1, 4]` can leap from index 0 to index 1, then from index 1 to the end. That is two leaps, not four steps. `[2, 1]` finishes in one leap. `[0]` needs none.

## Constraints

- Up to `100_000` leaps. Each leap is at least 0.
- The last index is reachable. One pass is the aim.
- Return the number of leaps. Do not change `jumps`.

## In the interview

Jump reach only asks whether. How do you count a leap only when the current leap's window is exhausted?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 134
```
