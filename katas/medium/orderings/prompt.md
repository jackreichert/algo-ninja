# Orderings

Return every permutation of the distinct integers in `values`, each exactly once.

## Contract

```python
def orderings(values: list[int]) -> list[list[int]]:
```

```javascript
export function orderings(values) {}
```

Each permutation contains every input value once. Compare two permutations at the first position where they differ. Whichever value appeared earlier in the input comes first, regardless of its numerical size.

The first permutation is `values` itself. Empty input has one permutation, `[]`. Raise `ValueError` if any input value repeats. Leave `values` unchanged.

In JavaScript, throw `Error` for `ValueError`.

## Examples

```python
orderings([1, 2]) == [[1, 2], [2, 1]]
orderings([1]) == [[1]]
orderings([]) == [[]]
```

For `[1, 2, 3]`, the result begins `[[1, 2, 3], [1, 3, 2], [2, 1, 3]]` and ends `[[3, 1, 2], [3, 2, 1]]`.

For `[8, 3]`, the result is `[[8, 3], [3, 8]]` because `8` appears first in the input.

## Constraints

- `0 <= len(values) <= 7`.
- Values are integers.
- The result contains `n!` permutations.
- The Python source check rejects `itertools` anywhere in `solution.py`.

## In the interview

If repeated input values were allowed, what would the distinct results for `[1, 1, 2]` be? How would you guarantee that each appears once?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 74
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
