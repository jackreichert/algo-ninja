# Power set

Return every subset of the distinct integers in `values`, including the full list and the empty subset.

## Contract

```python
def power_set(values: list[int]) -> list[list[int]]:
```

```javascript
export function powerSet(values) {}
```

List each subset once, keeping its elements in their original order.

To compare two subsets, find the first input value they disagree on. The subset containing that value comes first. This puts the full list first and the empty subset last.

Leave `values` unchanged.

## Examples

```python
power_set([1, 2]) == [[1, 2], [1], [2], []]
power_set([1]) == [[1], []]
power_set([]) == [[]]
```

For `[1, 2]`, `[1]` precedes `[2]` because the first input value is `1`. Reversing the input reverses the order of those singletons.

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
