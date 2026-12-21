# Plain search

Find the zero-based index of `target` in a list of distinct integers sorted in increasing order.

## What the list looks like

Each value is larger than the one before it. No value repeats. Index 0 is the first value, the smallest. The last index is the largest value.

Return that index when `target` is in the list. Return `-1` when it is not. An empty list is always `-1`.

A missing value between two neighbors is absent. In `[-1, 1]`, the number `0` sits between them and is not in the list. Return `-1`, not the index of either neighbor.

The first index and the last index are ordinary answers when the target is there. Do not treat an end as a special miss.

## Contract

```python
def plain_search(values: list[int], target: int) -> int:
```

```javascript
export function plainSearch(values, target) {}
```

## Examples

```python
plain_search([1, 3, 5, 7, 9], 7) == 3
plain_search([1, 3, 5, 7, 9], 1) == 0
plain_search([1, 3, 5, 7, 9], 9) == 4
plain_search([1, 3, 5, 7, 9], 2) == -1
plain_search([1, 3, 5, 7, 9], 4) == -1
plain_search([2, 4, 6, 8], 6) == 2
plain_search([2, 4, 6, 8], 8) == 3
plain_search([2, 4], 2) == 0
plain_search([-1, 1], 0) == -1
plain_search([], 1) == -1
plain_search([4], 4) == 0
```

In the first list, `7` is the fourth value, so its index is 3. `1` is index 0. `9` is index 4. `2` and `4` are not in the list.

## Constraints

- Leave the input data unchanged.
- `0 <= len(values) <= 100_000`
- Aim for O(log n) time and O(1) extra memory.

## In the interview

If duplicate values were allowed, how would you guarantee the first matching index while keeping the same time bound?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 29
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
