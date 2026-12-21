# Majority mark

`values` is a nonempty list of integers. One value appears more than half the time. Return that value.

The majority is strict: it appears more than `len(values) / 2` times, so two values cannot tie. This is not a frequency map you have to return. The answer is the value, not its count.

## Contract

```python
def majority_mark(values: list[int]) -> int:
```

```javascript
export function majorityMark(values) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
majority_mark([3, 2, 3]) == 3
majority_mark([2, 2, 1, 1, 1, 2, 2]) == 2
```

`[2, 2, 1, 1, 1, 2, 2]` has seven values. `2` appears four times, which is more than half. `1` appears three times and is not the answer.

## Constraints

- `values` is nonempty and holds one strict majority.
- Up to `100_000` integers.
- Leave `values` unchanged.

## In the interview

A second pass can confirm a candidate. What fact in the prompt lets you skip that confirmation?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 174
```
