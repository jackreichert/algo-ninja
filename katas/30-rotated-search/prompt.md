# Rotated search

A list of distinct version numbers was sorted, then rotated. Some suffix was moved in front of the prefix. The list may also be rotated by zero places, so it is still sorted.

Find the index of a target version.

## Contract

```python
def rotated_search(versions: list[int], target: int) -> int:
```

```javascript
export function rotatedSearch(versions, target) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

Return the index, or `-1` when the target is absent.

Values are distinct. An empty list returns `-1`.

## Examples

```python
rotated_search([4, 5, 6, 7, 0, 1, 2], 0) == 4
rotated_search([4, 5, 6, 7, 0, 1, 2], 3) == -1
rotated_search([1, 2, 3, 4], 3) == 2
rotated_search([3, 1], 1) == 1
rotated_search([], 1) == -1
```

## Constraints

- `0 <= len(versions) <= 10_000`
- Aim for O(log n) time and O(1) extra memory.

## In the interview

Allow repeated values. Compare an array of all 1s with one that hides a single 0 among the 1s. Can you still guarantee logarithmic time when searching for 0? Defend your answer.

```bash
uv run dojo test 30
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
