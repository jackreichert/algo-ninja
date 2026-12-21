# Short cover

`values` holds positive integers. Return the length of the shortest contiguous slice whose sum is at least `target`.

Covering window, kata 28, is the same window on letters. Here the result is a length, not the slice. Return `0` when no slice is large enough. A subsequence that skips values does not count.

## Contract

```python
def short_cover(values: list[int], target: int) -> int:
```

```javascript
export function shortCover(values, target) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
short_cover([2, 3, 1, 2, 4, 3], 7) == 2
short_cover([1, 1, 1], 4) == 0
short_cover([1, 4, 4], 4) == 1
```

`[1, 4, 4]` with target 4 has length 1, the single 4, not the longer prefix. `[1, 1, 1]` with target 4 returns 0 because the whole slice still sums to 3. On the longer example, `4 + 3` is a cover of length 2, shorter than `2 + 3 + 1 + 2`.

## Constraints

- Values are positive integers.
- The slice must be contiguous.
- Aim for one pass that grows the right end and shrinks the left end.

## In the interview

Covering window grows until every required letter is inside. What numeric test replaces that letter check here?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 96
```
