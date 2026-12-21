# Sorted pair

`values` is sorted in ascending order. Find two different indices whose values add up to `target`.

Return `[left, right]` with `left < right`. When several pairs work, choose the smallest `left`. For that `left`, choose the largest `right`. Return `None` when no pair works. This is not pair sum: the list is already sorted, and a map of values to indices is the slow version here.

Leave `values` unchanged.

## Contract

```python
def sorted_pair(values: list[int], target: int) -> list[int] | None:
```

```javascript
export function sortedPair(values, target) {}
```

Write `solution.py` and `solution.js`. In JavaScript, use `null` for `None`.

## Examples

```python
sorted_pair([1, 2, 4, 6], 6) == [1, 2]
sorted_pair([1, 2, 3, 3], 4) == [0, 3]
sorted_pair([1, 1, 2], 2) == [0, 1]
sorted_pair([1, 2, 3], 7) is None
sorted_pair([], 0) is None
```

`[1, 2, 3, 3]` contains two pairs that add to 4: indices `[0, 2]` and `[0, 3]`. The larger right index wins. `[0, 3]` is 1 + 3.

## Constraints

- `values` is sorted ascending and may hold duplicates.
- Up to `100_000` numbers.
- Aim for one pass from the two ends and a constant amount of extra memory.

## In the interview

Pair sum, kata 25, can see the numbers in any order. What work do you drop once the caller promises the list is sorted?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 90
```
