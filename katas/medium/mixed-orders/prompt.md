# Mixed orders

`values` may repeat. Return every distinct arrangement of those values. Orderings, kata 74, is the same listing when every value is distinct.
Sort the arrangements lexicographically. Equal values do not make extra copies: `[1, 1, 2]` has three arrangements, not six. An empty input has one arrangement, the empty list. Leave `values` unchanged.

## Contract

```python
def mixed_orders(values: list[int]) -> list[list[int]]:
```

```javascript
export function mixedOrders(values) {}
```

## Examples

```python
mixed_orders([1, 1, 2]) == [[1, 1, 2], [1, 2, 1], [2, 1, 1]]
mixed_orders([]) == [[]]
mixed_orders([2, 1]) == [[1, 2], [2, 1]]
```

The two 1s in `[1, 1, 2]` are the same value, so swapping them does not create a new list. `[2, 1]` is not already sorted, and the result still starts with `[1, 2]`.

## Constraints

- Up to 8 values. Repeated values shrink the listing.
- Each arrangement is a new list. Do not sort the caller's list.
- The result is sorted as lists of numbers, smallest first.

## In the interview

How many distinct results can eight values produce? How does one repeated value change that number?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 119
```
