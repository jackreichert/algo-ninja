# Warmer span

A room log records one temperature per day. For each day, report the wait until the first strictly warmer day.

## Contract

```python
def warmer_span(temps: list[int]) -> list[int]:
```

```javascript
export function warmerSpan(temps) {}
```

Return one integer per entry in `temps`, in the same order. At index `i`, the wait is the number of days from day `i` to the earliest later day with a higher temperature. Equal temperatures do not qualify. Use `0` if no such day exists and return `[]` for an empty log.

## Examples

```python
warmer_span([73, 74, 75, 71, 69, 72, 76, 73]) == [1, 1, 4, 2, 1, 1, 0, 0]
warmer_span([30, 40, 50, 60]) == [1, 1, 1, 0]
warmer_span([30, 60, 90]) == [1, 1, 0]
warmer_span([]) == []
```

In the first log, the reading of `75` is followed by `71`, `69`, `72`, then `76`. The wait is four days.

## Constraints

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
