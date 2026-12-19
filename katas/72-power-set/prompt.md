# Power set

List every subset of a set of distinct ids.

## Contract

```python
def power_set(values: list[int]) -> list[list[int]]:
```

```javascript
export function powerSet(values) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

`values` holds distinct integers. Return every subset. Inside a subset, keep the relative order from `values`.

Order the subsets by this rule: at each index, first include the value, then skip it. The full list comes first. The empty subset comes last.

Do not change `values`.

## Examples

```python
power_set([1, 2]) == [[1, 2], [1], [2], []]
power_set([1]) == [[1], []]
power_set([]) == [[]]
```

## Constraints

- `0 <= len(values) <= 16`
- Values are distinct.
- The answer has `2^n` subsets. Writing them down is the bound.

## In the interview

If you add one more value, how many subsets do you produce and how many element references do you copy in total? What memory would a lazy iterator save?

```bash
uv run dojo test 72
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
