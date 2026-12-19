# Window peaks

A window of length `k` slides from the left of a list to the right, one step at a time. Return the maximum inside each window, in order.

## Contract

```python
def window_peaks(values: list[int], k: int) -> list[int]:
```

```javascript
export function windowPeaks(values, k) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

Raise `ValueError` when `k < 1` or `k` is greater than the length of `values`. An empty list is rejected by that rule.

## Examples

```python
window_peaks([2, 1, 4, 3], 2) == [2, 4, 4]
window_peaks([4], 1) == [4]
window_peaks([1, 3, 2], 3) == [3]
```

## Constraints

- `1 <= k <= len(values) <= 100_000`
- Aim for O(n) time. Each index enters and leaves a deque once.

## In the interview

A heap of the window also answers this, with a lazy deletion of indexes that have slid out. When is the deque the better story?

```bash
uv run dojo test 35
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
