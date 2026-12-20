# Plain search

Find the zero-based index of `target` in a list of distinct integers sorted in increasing order.

## Contract

```python
def plain_search(values: list[int], target: int) -> int:
```

```javascript
export function plainSearch(values, target) {}
```

Return the matching index, or `-1` if the target is absent. An empty list always gives `-1`.

## Examples

```python
plain_search([1, 3, 5, 7, 9], 7) == 3
plain_search([1, 3, 5, 7, 9], 2) == -1
plain_search([], 1) == -1
plain_search([4], 4) == 0
```

In the first list, `7` is the fourth value, so its index is 3.

## Constraints

- `0 <= len(values) <= 100_000`
- Aim for O(log n) time and O(1) extra memory.

## In the interview

If duplicate values were allowed, how would you guarantee the first matching index while keeping the same time bound?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 29
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
