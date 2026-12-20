# Rotated search

A list of distinct version numbers started in increasing order. A block from the end may have moved to the front, keeping both blocks in their original order. Find a target version in the resulting list.

## Contract

```python
def rotated_search(versions: list[int], target: int) -> int:
```

```javascript
export function rotatedSearch(versions, target) {}
```

Return the zero-based index of `target` in `versions` as given. Return `-1` if the target is absent, including when the list is empty.

## Examples

```python
rotated_search([4, 5, 6, 7, 0, 1, 2], 0) == 4
rotated_search([4, 5, 6, 7, 0, 1, 2], 3) == -1
rotated_search([1, 2, 3, 4], 3) == 2
rotated_search([3, 1], 1) == 1
rotated_search([], 1) == -1
```

In the first example, four entries precede `0` after the rotation. The third example has no rotation.

## Constraints

- `0 <= len(versions) <= 10_000`
- Aim for O(log n) time and O(1) extra memory.

## In the interview

If version numbers could repeat, would the same worst-case time bound hold? Justify your answer.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 30
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
