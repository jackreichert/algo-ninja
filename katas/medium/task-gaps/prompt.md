# Task gaps

`tasks` is a list of single-letter names. The same letter needs at least `gap` other slots between repeats. Return the minimum schedule length.

An idle slot counts toward the length and toward the gap. Different letters have no gap between them. You may reorder the tasks. An empty list has length `0`. This is not the number of distinct letters.

## Contract

```python
def task_gaps(tasks: list[str], gap: int) -> int:
```

```javascript
export function taskGaps(tasks, gap) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
task_gaps(["A", "A", "A", "B", "B", "B"], 2) == 8
task_gaps(["A", "A", "A", "B", "B", "B"], 0) == 6
task_gaps([], 2) == 0
```

With gap `2`, `A` and `B` alternate, and one idle is still required in each frame: `A`, `B`, idle, `A`, `B`, idle, `A`, `B`. That is length `8`. Gap `0` needs no idle, so the length is the task count `6`.

## Constraints

- Tasks are single letters. `gap` is at least `0`.
- Up to `10_000` tasks.
- Leave `tasks` unchanged.

## In the interview

The busiest letter appears `hot` times, and `ties` letters are that busy. Why is `(hot - 1) * (gap + 1) + ties` a lower bound?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 199
```
