# Window peaks

A window covers `k` consecutive values. Start at the left edge, move it one position at a time, and report the largest value in each full window.

## What a window is

The first window is the first `k` values. The next window drops the leftmost value and takes the next value on the right. Stop when another step would run past the end.

```text
2  1  4  3     k = 2
[2  1]         largest 2
   [1  4]      largest 4
      [4  3]   largest 4
```

Return one largest value per window, in that left-to-right order. The result has `len(values) - k + 1` numbers. Report a window even when its largest value is the same as the window before it. Do not collapse those repeats into one entry.

A value that has slid out of the window no longer counts. In `[9, 1, 2, 8]` with `k = 3`, the windows are `[9, 1, 2]` and `[1, 2, 8]`. The largest values are `9` and then `8`. The `9` is not the answer for the second window.

`k = 1` makes each value its own window. One window that covers the whole list returns that list's largest value, as a one-element list.

Raise `ValueError` if `k < 1` or `k` is greater than the number of values. No window size is valid for an empty list.

In JavaScript, throw `Error` for `ValueError`.

## Contract

```python
def window_peaks(values: list[int], k: int) -> list[int]:
```

```javascript
export function windowPeaks(values, k) {}
```

## Examples

```python
window_peaks([2, 1, 4, 3], 2) == [2, 4, 4]
window_peaks([4], 1) == [4]
window_peaks([1, 3, 2], 3) == [3]
window_peaks([5, 5, 5], 2) == [5, 5]
window_peaks([9, 1, 2, 8], 3) == [9, 8]
```

`[5, 5, 5]` with `k = 2` has two windows, `[5, 5]` and `[5, 5]`. Both contribute `5`. The result is `[5, 5]`, not `[5]`.

`window_peaks([1, 2], 0)` raises. `window_peaks([1], 2)` raises.

## Constraints

- Leave the input data unchanged.
- `1 <= k <= len(values) <= 100_000`
- Aim for O(n) time.

## In the interview

Suppose you must also return the earliest index of each maximum. How would you handle a window with repeated maxima?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 35
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
