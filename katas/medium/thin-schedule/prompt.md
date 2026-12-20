# Thin schedule

Return the minimum number of blocks you must remove so that no two remaining blocks share any time. Sharing even one endpoint counts as a conflict.

## Contract

```python
def thin_schedule(blocks: list[tuple[int, int]]) -> int:
```

```javascript
export function thinSchedule(blocks) {}
```

A block is an inclusive pair `(start, end)` in Python or `[start, end]` in JavaScript. A block may start and end at the same time. The schedule may be unsorted.

You may only remove whole blocks. Return the number removed, including `0` for an empty or conflict-free schedule.

If any block has `end < start`, raise `ValueError` in Python or throw `Error` in JavaScript.

## Examples

```python
thin_schedule([(1, 4), (2, 3), (4, 6)]) == 1
thin_schedule([(1, 2), (2, 3)]) == 1
thin_schedule([(1, 2), (3, 4)]) == 0
```

In the first schedule, removing `(1, 4)` leaves two compatible blocks. Removing either of the others would leave a conflict.

## Constraints

- `0 <= len(blocks) <= 10_000`
- Aim for O(n log n) time and O(1) extra memory beyond any space used for sorting.

## In the interview

Suppose each block has a cancellation fee. Would minimizing the number of removals also minimize the total fee? Justify your answer with a schedule.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 21
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
