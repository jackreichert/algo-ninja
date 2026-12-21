# Meeting free

`intervals` is a list of closed intervals `[start, end]`. Return whether no two intervals conflict.

Thin schedule, kata 21, counts removals. This only asks whether zero removals are enough. Sharing an endpoint conflicts. `(1, 2)` and `(2, 3)` are not free. An empty list is free. In JavaScript, `true` and `false` stand in for `True` and `False`.

## Contract

```python
def meeting_free(intervals: list[list[int]]) -> bool:
```

```javascript
export function meetingFree(intervals) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
meeting_free([[0, 30], [5, 10], [15, 20]]) is False
meeting_free([[7, 10], [2, 4]]) is True
meeting_free([]) is True
```

`[5, 10]` sits inside `[0, 30]`, so the first list conflicts even though `[15, 20]` is a separate block. `[7, 10]` and `[2, 4]` do not share a time. The list may arrive unsorted.

## Constraints

- Intervals are closed. `start <= end`.
- Up to `10_000` intervals.
- Leave `intervals` unchanged.

## In the interview

Once the intervals are sorted by start, which single comparison with the previous end detects a conflict?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 198
```
