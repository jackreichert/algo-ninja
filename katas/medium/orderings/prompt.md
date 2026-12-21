# Orderings

Return every rearrangement of the distinct integers in `values`, each exactly once.

## What a rearrangement is

A rearrangement, or permutation, is a list that contains every input value once. The values may sit in a different order. `[1, 2]` and `[2, 1]` are the two rearrangements of `[1, 2]`.

Order does not follow the size of the numbers. It follows the order of the input. A value that appears earlier in `values` is the earlier value, even when it is numerically larger. In `[8, 3]`, `8` is earlier than `3`.

Each result is a new list. The first result has the same values in the same order as the input, and it is not the input list itself. Leave `values` unchanged.

## Contract

```python
def orderings(values: list[int]) -> list[list[int]]:
```

```javascript
export function orderings(values) {}
```

Compare two rearrangements at the first position where they differ. Whichever value appeared earlier in the input comes first.

The first rearrangement is the input order. An empty input has one rearrangement, `[]`. One value has one rearrangement, a list that holds that value.

Raise `ValueError` if any value repeats, even when the copies are not neighbors. `[1, 1]` and `[2, 1, 2]` both raise.

In JavaScript, throw `Error` for `ValueError`.

## Examples

```python
orderings([]) == [[]]
orderings([1]) == [[1]]
orderings([1, 2]) == [[1, 2], [2, 1]]
orderings([8, 3]) == [[8, 3], [3, 8]]
orderings([1, 2, 3]) == [
    [1, 2, 3],
    [1, 3, 2],
    [2, 1, 3],
    [2, 3, 1],
    [3, 1, 2],
    [3, 2, 1],
]
orderings([3, 1, 2]) == [
    [3, 1, 2],
    [3, 2, 1],
    [1, 3, 2],
    [1, 2, 3],
    [2, 3, 1],
    [2, 1, 3],
]
```

For `[1, 2, 3]`, `[1, 2, 3]` comes before `[1, 3, 2]` because the lists differ at the second value, and `2` appears earlier in the input than `3`. `[1, 3, 2]` comes before `[2, 1, 3]` because they differ at the first value, and `1` appears earlier than `2`.

For `[3, 1, 2]`, the input order is `3`, then `1`, then `2`. Every list that starts with `3` comes first. Among those, `[3, 1, 2]` comes before `[3, 2, 1]`, because `1` appears earlier in the input than `2`.

## Constraints

- `0 <= len(values) <= 7`.
- Values are integers.
- The result contains `n!` permutations: `n × (n − 1) × … × 1` lists. When `n` is 0, that product is 1, and the result is `[[]]`.
- The Python source check rejects `itertools` anywhere in `solution.py`.

## In the interview

If repeated input values were allowed, what would the distinct results for `[1, 1, 2]` be? How would you guarantee that each appears once?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 74
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
