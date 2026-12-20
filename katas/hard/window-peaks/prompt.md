# Window peaks

A window covers `k` consecutive values. Starting at the left edge, move it one position at a time and report the largest value in each full window.

## Contract

```python
def window_peaks(values: list[int], k: int) -> list[int]:
```

```javascript
export function windowPeaks(values, k) {}
```

Return a list of `len(values) - k + 1` maxima in order of window position. Include a result for every window, even when neighboring windows have the same maximum.

Raise `ValueError` if `k < 1` or `k > len(values)`. No window size is valid for an empty list.

In JavaScript, throw `Error` for `ValueError`.

## Examples

```python
window_peaks([2, 1, 4, 3], 2) == [2, 4, 4]
window_peaks([4], 1) == [4]
window_peaks([1, 3, 2], 3) == [3]
```

The first example has windows `[2, 1]`, `[1, 4]` and `[4, 3]`. The last two both contribute `4`.

## Constraints

- `1 <= k <= len(values) <= 100_000`
- Aim for O(n) time.

## In the interview

Suppose you must also return the earliest index of each maximum. How would you handle a window with repeated maxima?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 35
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
