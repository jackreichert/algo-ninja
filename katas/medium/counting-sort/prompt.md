# Counting sort

Sort integers with counting sort. Values may be negative or repeated.

## What you return

Return a new list in ascending numeric order. Keep every copy of a repeated value.

Leave `values` unchanged, including when it is already sorted or empty. The returned list is a different object. An empty input returns a new empty list. Do not look for a minimum in an empty list. There is no span to count.

The order is numeric, from smallest to largest. It is not the order of first appearance. Copies of the same value stay, and they sit together at that value's place in the numeric order.

## How the sort works

Find the smallest value and the largest value. Count every integer from the smallest through the largest, including integers that never appear. Those zero counts are the gaps. A negative smallest value is the start of the range. Do not drop the sign. `-1` is smaller than `0`. It is not the same slot as `1`. `span` in the constraints is `max(values) - min(values) + 1` for a nonempty list.

Then write the result from the smallest integer upward. Write each integer as many times as it occurred. An integer that occurred zero times adds nothing, and it still takes the place that keeps the later integers in order.

## Contract

```python
def counting_sort(values: list[int]) -> list[int]:
```

```javascript
export function countingSort(values) {}
```

Implement the sort in your sheet. The tests read the whole file, comments included.

- In `solution.py`, the tests reject `sorted(`, `.sort(`, and `heapq`.
- In `solution.js`, the tests reject `.sort(` and `.toSorted(`.

## Examples

```python
counting_sort([4, 1, 3, 1, 2]) == [1, 1, 2, 3, 4]
counting_sort([-1, 2, -1]) == [-1, -1, 2]
counting_sort([]) == []
```

`[4, 1, 3, 1, 2]` counts two `1`s, one `2`, one `3`, and one `4`. Both copies of `1` are written. The caller's list is still `[4, 1, 3, 1, 2]`.

`[-1, 2, -1]` runs from `-1` to `2`. `-1` occurs twice, `0` occurs zero times, `1` occurs zero times, and `2` occurs once. The result is `[-1, -1, 2]`. The zeros for `0` and `1` are why `2` does not slide forward into the wrong place. Both copies of `-1` stay.

`[-2, 0, -2, 5, 3]` returns `[-2, -2, 0, 3, 5]`. `[1, 2, 3]` returns a new list `[1, 2, 3]`, not the input object.

## Constraints

- `0 <= len(values) <= 100_000`
- For nonempty input, `span = max(values) - min(values) + 1`. Aim for O(n + span) time.

## In the interview

Compare 100,000 values between 0 and 100 with three values a billion apart. How much memory would you need in each case?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 68
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
