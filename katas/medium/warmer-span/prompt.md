# Warmer span

A room log records one temperature per day. For each day, report how far ahead the first strictly warmer day is.

## What the wait is

The result has one integer per day, in the same order as `temps`. It is not sorted.

At index `i`, look only at later days. The wait is the later index minus `i`, for the nearest later day whose temperature is greater than `temps[i]`. A warmer day on the next index has wait `1`, not `0`.

Equal is not warmer. A later day with the same temperature does not count. Keep looking. If no later day is strictly greater, the wait is `0`.

`0` means "no warmer day." It does not mean "tomorrow." The last day is always `0`. A day at the end of a flat stretch is `0` when nothing later is higher. A steadily cooling log is all `0`s. A log of identical readings is all `0`s.

Temperatures are integers and may be negative. `-1` is warmer than `-2`. Compare them the same way as positive numbers.

Return `[]` for an empty log.

## Contract

```python
def warmer_span(temps: list[int]) -> list[int]:
```

```javascript
export function warmerSpan(temps) {}
```

## Examples

```python
warmer_span([73, 74, 75, 71, 69, 72, 76, 73]) == [1, 1, 4, 2, 1, 1, 0, 0]
warmer_span([30, 40, 50, 60]) == [1, 1, 1, 0]
warmer_span([30, 60, 90]) == [1, 1, 0]
warmer_span([]) == []
warmer_span([5, 5, 5]) == [0, 0, 0]
warmer_span([5, 4, 5]) == [0, 1, 0]
warmer_span([9, 8, 7]) == [0, 0, 0]
warmer_span([1]) == [0]
warmer_span([-2, -2, -1]) == [2, 1, 0]
warmer_span([70, 69, 68, 71]) == [3, 2, 1, 0]
warmer_span([8, 6, 8, 8, 9]) == [4, 1, 2, 1, 0]
```

In the first log, index 2 holds `75`. After it come `71`, `69`, `72`, and then `76`. The first greater reading is four positions later, so the wait is `4`.

In `[5, 4, 5]`, the later `5` equals the first `5`. It is not warmer, so the first wait is `0`. The `4` waits `1`.

In `[-2, -2, -1]`, the middle `-2` is not warmer than the first. The first wait is `2`, the distance to `-1`.

In `[8, 6, 8, 8, 9]`, the first `8` ignores both later `8`s. The first greater day is `9`, four positions later. The `8` at index 2 also waits for `9`, so its wait is `2`, not `1`.

## Constraints

- Leave the input data unchanged.
- `0 <= len(temps) <= 100_000`
- Temperatures are integers and may be negative.
- Aim for O(n) time.

## In the interview

How does your running time compare on a steadily cooling week, a steadily warming week and a week of identical readings?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 33
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
