# Squared sorted

Given integers in nondecreasing order, return their squares in nondecreasing order.

## Contract

```python
def squared_sorted(values: list[int]) -> list[int]:
```

```javascript
export function squaredSorted(values) {}
```

Return a new list with one square per input element, including duplicates. Leave `values` unchanged. Return `[]` for an empty input.

## Examples

```python
squared_sorted([-4, -1, 0, 3, 10]) == [0, 1, 9, 16, 100]
squared_sorted([-7, -3, 2, 3, 11]) == [4, 9, 9, 49, 121]
squared_sorted([]) == []
```

In the second example, both `-3` and `3` contribute a `9`.

## Constraints

- `0 <= len(values) <= 100_000`
- The input is sorted in nondecreasing order.
- Aim for O(n) time.

## In the interview

How would you justify the time bound on a list of all negative values? Does the same argument work when the signs are mixed?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 03
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
