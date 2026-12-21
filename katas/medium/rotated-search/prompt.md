# Rotated search

A list of distinct integers started in increasing order. Find a target in that list after one block move.

## What the list looks like

Start with every value different, and each value larger than the one before it. Cut the list in one place. Move the left piece to the end, as one block, keeping the order inside the piece. The right piece stays in its order and becomes the front.

```text
0 1 2 | 4 5 6 7
left piece moves to the end:
4 5 6 7 0 1 2
```

The cut can be at the very start. Then nothing moves, and the list stays increasing:

```text
1 2 3 4
```

The cut can be just after the first value. Then only that value moves to the end:

```text
1 | 2 3 4 5
becomes
2 3 4 5 1
```

After the move there is at most one drop, a place where a value is smaller than the value before it. Before that drop, values increase. After it, values increase. Every value in the front piece is larger than every value in the back piece, because the front piece came from the high end of the original list. If there is no drop, the whole list is still increasing.

The list you search is the list after the move. Return the zero-based index in that list, not the place the value had before the move. Index 0 is the first entry.

Return `-1` when the target is absent, including when the list is empty. A value that would have fit between two entries, but is not actually present, is absent.

## Contract

```python
def rotated_search(versions: list[int], target: int) -> int:
```

```javascript
export function rotatedSearch(versions, target) {}
```

## Examples

```python
rotated_search([4, 5, 6, 7, 0, 1, 2], 0) == 4
rotated_search([4, 5, 6, 7, 0, 1, 2], 4) == 0
rotated_search([4, 5, 6, 7, 0, 1, 2], 2) == 6
rotated_search([4, 5, 6, 7, 0, 1, 2], 7) == 3
rotated_search([4, 5, 6, 7, 0, 1, 2], 3) == -1
rotated_search([6, 7, 1, 2, 3, 4, 5], 7) == 1
rotated_search([2, 3, 4, 5, 1], 1) == 4
rotated_search([1, 2, 3, 4], 3) == 2
rotated_search([1, 3, 5, 7], 1) == 0
rotated_search([1, 3, 5, 7], 8) == -1
rotated_search([3, 1], 1) == 1
rotated_search([2, 1], 2) == 0
rotated_search([1], 1) == 0
rotated_search([1], 2) == -1
rotated_search([], 1) == -1
```

In the first list, the drop is between `7` and `0`. The target `0` is at index 4. The target `3` is not in the list. `[2, 3, 4, 5, 1]` drops only at the last index. The target `1` is that last entry, index 4. `[6, 7, 1, 2, 3, 4, 5]` still has `7` in the front piece, at index 1.

`[1, 2, 3, 4]` and `[1, 3, 5, 7]` did not move. The search still returns the index in the list you were given.

## Constraints

- Leave the input data unchanged.
- `0 <= len(versions) <= 10_000`
- Aim for O(log n) time and O(1) extra memory.

## In the interview

If version numbers could repeat, would the same worst-case time bound hold? Justify your answer.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 30
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
