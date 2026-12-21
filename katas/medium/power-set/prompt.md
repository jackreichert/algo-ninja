# Power set

Return every subset of the distinct integers in `values`, including the full list and the empty subset.

## What a subset is

A subset is a selection of the input values. You may select every value, some of them, or none.

The values in one subset do not have to sit next to each other in the input. Inside the subset, keep the order they already have. Do not sort them. If `4` appears before `-1` in the input, it appears before `-1` in the subset.

Each subset is a separate list. Two results are not the same list object. Leave `values` unchanged.

## Contract

```python
def power_set(values: list[int]) -> list[list[int]]:
```

```javascript
export function powerSet(values) {}
```

List each different subset once. Each value is either kept or dropped. Those choices multiply, so `n` values give `2^n` subsets. Zero values have one subset, the empty list.

Order the subsets by walking the input from left to right. Stop at the first value that belongs to one subset and not the other. The subset that contains that value comes first.

The full list comes first, because it contains every value. The empty subset comes last, because it contains none.

## Examples

```python
power_set([1, 2]) == [[1, 2], [1], [2], []]
power_set([1]) == [[1], []]
power_set([]) == [[]]
power_set([4, -1]) == [[4, -1], [4], [-1], []]
power_set([1, 2, 3]) == [
    [1, 2, 3],
    [1, 2],
    [1, 3],
    [1],
    [2, 3],
    [2],
    [3],
    [],
]
```

For `[1, 2]`, `[1]` comes before `[2]`. The first input value is `1`, and only the first of those subsets contains it. Reversing the input reverses those one-value subsets.

For `[4, -1]`, numeric order would put `-1` first. This order does not. `4` is the earlier input value, so every subset that contains `4` comes first.

For `[1, 2, 3]`, every subset that contains `1` comes before every subset that does not. Among subsets that contain `1`, those that also contain `2` come first. Among those, the subset that contains `3` comes first.

## Constraints

- `0 <= len(values) <= 16`
- Values are distinct.
- The result contains `2^n` subsets.

## In the interview

How many element references does the entire result contain for `n` input values? How would yielding one subset at a time affect peak memory?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 72
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
