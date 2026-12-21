# Next order

`values` is a sequence of integers. Return the next permutation in lexicographic order as a new list.

If `values` is already the last permutation, the next order is the ascending list. Equal neighbors stay in the order the swap and reverse produce. Do not rearrange the caller's list.

## Contract

```python
def next_order(values: list[int]) -> list[int]:
```

```javascript
export function nextOrder(values) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
next_order([1, 2, 3]) == [1, 3, 2]
next_order([3, 2, 1]) == [1, 2, 3]
next_order([1, 1, 5]) == [1, 5, 1]
```

`[1, 1, 5]` does not swap the last two blindly into `[1, 5, 1]` by looking only at the end. The first ascent from the right is the second `1`, and that `1` trades with `5`. `[3, 2, 1]` has no ascent, so the whole list flips into sorted order.

## Constraints

- `values` may contain duplicates.
- Up to `10_000` integers.
- Return a new list and leave `values` unchanged.

## In the interview

The suffix after the pivot is descending. Why is reversing that suffix, after one swap, enough to make it the smallest possible tail?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 175
```
