# Merge lanes

Each lane is sorted ascending. Merge every lane into one sorted list. An empty lane contributes nothing.

Merge relays, kata 39, merges two sorted lists. Here the number of lanes is not fixed. When two heads are equal, either lane may supply the next value. The merged list only has to be sorted.

## Contract

```python
def merge_lanes(lanes: list[list[int]]) -> list[int]:
```

```javascript
export function mergeLanes(lanes) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
merge_lanes([[1, 4, 5], [1, 3, 4], [2, 6]]) == [1, 1, 2, 3, 4, 4, 5, 6]
merge_lanes([[], [1]]) == [1]
merge_lanes([]) == []
```

The two 1s come from different lanes and both appear. An empty lane adds nothing. No lanes at all return `[]`.

## Constraints

- Every lane is sorted ascending. Lanes may be empty.
- Equal heads may be taken from any lane.
- Aim to look at one head per lane, not to scan every head on each step.

## In the interview

Merge relays keeps two pointers. What do you keep when the number of lanes is not two?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 98
```
