# Merge sort

Implement merge sort. Return a new list of the same integers in nondecreasing order.

## What the words mean

Nondecreasing means each value is less than or equal to the next. Equal values count as in order. It does not mean strictly increasing, and it does not mean the order the values arrived in.

Numeric order puts a negative before zero and zero before a positive. `-2` comes before `0`. `0` comes before `5`.

The result has one entry for every input entry. Repeated values stay repeated. You do not drop a duplicate, and you do not add a value that was not there.

Leave `values` unchanged. The result is a new list. Returning the same list object fails, including when the input is empty and when it is already sorted.

Merge sort gets there by splitting the values into a left half and a right half, sorting each half the same way, and combining them. One value is already sorted. No values is an empty half. Combining walks the two sorted halves from the front and repeatedly takes the smaller value that is waiting. When those two values are equal, take either. When one half runs out, take the rest of the other in the order it already has. A list that arrived already sorted is split and combined the same way.

Equal values are indistinguishable in the result. Either copy may stand first.

The tests read `solution.py` and reject `sorted(`, `.sort(`, and `heapq`. The tests read `solution.js` and reject `.sort(` and `.toSorted(`.

## Contract

```python
def merge_sort(values: list[int]) -> list[int]:
```

```javascript
export function mergeSort(values) {}
```

Return the new list. An empty input returns a new empty list.

## Examples

```python
merge_sort([5, 1, 4, 2, 3]) == [1, 2, 3, 4, 5]
merge_sort([2, 2, 1]) == [1, 2, 2]
```

`[5, 1, 4, 2, 3]` returns `[1, 2, 3, 4, 5]`. The list you passed is still `[5, 1, 4, 2, 3]`.

`[2, 2, 1]` returns `[1, 2, 2]`. Both `2`s stay.

`[]` returns a new `[]`. `[1]` returns a new `[1]`.

`[2, 1]` returns `[1, 2]`. `[1, 2, 2, 1]` returns `[1, 1, 2, 2]`.

`[5, 4, 3, 2, 1]` returns `[1, 2, 3, 4, 5]`. `[1, 2, 3]` returns a new `[1, 2, 3]`, and the input is unchanged.

`[-2, 0, -2, 5, 3]` returns `[-2, -2, 0, 3, 5]`. `[3, 3, 3]` returns `[3, 3, 3]`.

A list of 50 values is checked the same way: a new list, nondecreasing, and the input left as it arrived.

## Constraints

- `0 <= len(values) <= 100_000`
- Aim for O(n log n) time on every input.

## In the interview

How would you adapt your implementation if the data were ten times larger than the available memory? What would determine the cost of reading and writing the data?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 18
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
