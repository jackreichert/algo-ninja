# Reverse pairs

Count pairs `i < j` with `values[i] > 2 * values[j]`. Use that integer comparison.

The pair is strict: equal to twice the later value does not count. An empty list has `0` pairs. Leave `values` unchanged.

## Contract

```python
def reverse_pairs(values: list[int]) -> int:
```

```javascript
export function reversePairs(values) {}
```

## Examples

```python
reverse_pairs([1, 3, 2, 3, 1]) == 2
reverse_pairs([2, 4, 3, 5, 1]) == 3
reverse_pairs([]) == 0
```

`[1, 3, 2, 3, 1]` counts the `3` at index 1 against the final `1`, and the `3` at index 3 against that same `1`. `2` is not greater than `2 * 1`. `[2, 4, 3, 5, 1]` has three values that clear twice the final `1`.

## Constraints

- Values are integers and may be negative.
- Up to `50_000` integers.
- Aim for O(n log n) time.
- Leave `values` unchanged.

## In the interview

Can an equal pair of negative values qualify? How does that compare with equal positive values?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 190
```
