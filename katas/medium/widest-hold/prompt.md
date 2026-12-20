# Widest hold

A wall of height `heights[i]` stands at each position `i`. Choose two walls that hold the most water between them. Only the two chosen walls affect the result.

## Contract

```python
def widest_hold(heights: list[int]) -> int:
```

```javascript
export function widestHold(heights) {}
```

For positions `i < j`, the capacity is `(j - i) * min(heights[i], heights[j])`. Return the largest capacity, or `0` for fewer than two walls.

Any negative height is invalid, even in a one-wall input. Raise `ValueError` in Python or throw `Error` in JavaScript.

## Examples

```python
widest_hold([1, 3, 2, 5, 4]) == 9
widest_hold([2, 1, 2]) == 4
widest_hold([5]) == 0
```

The walls at indices 1 and 4 in the first example are three units apart. The shorter wall is three units tall, so the capacity is `3 × 3 = 9`.

## Constraints

- `0 <= len(heights) <= 100_000`
- Aim for one pass and O(1) extra memory.

## In the interview

Would your approach still work if the walls were at irregularly spaced positions given in increasing order? Explain how the distance affects your reasoning.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 04
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
