# Thin schedule

A schedule is a list of inclusive blocks. Drop as few as possible so that no two remaining blocks overlap or touch. A block that ends at `t` and a block that starts at `t` cannot both stay. Return how many blocks you drop.

## Contract

```python
def thin_schedule(blocks: list[tuple[int, int]]) -> int:
```

```javascript
export function thinSchedule(blocks) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

Each block is `(start, end)` with `end >= start`. The list may be unsorted. Raise `ValueError` when any block has `end < start`. An empty list drops nothing.

## Examples

```python
thin_schedule([(1, 4), (2, 3), (4, 6)]) == 1
thin_schedule([(1, 2), (2, 3)]) == 1
thin_schedule([(1, 2), (3, 4)]) == 0
```

`(2, 3)` and `(4, 6)` can both stay. `(1, 4)` touches `(4, 6)` and overlaps `(2, 3)`, so it is the one drop.

## Constraints

- `0 <= len(blocks) <= 10_000`
- Aim for O(n log n) time from the sort, and O(1) extra memory besides that sort.

## In the interview

You keep the block that ends first, then skip anything that starts too soon. Why is that block safe to keep, rather than a longer block that ends later?

```bash
uv run dojo test 21
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
