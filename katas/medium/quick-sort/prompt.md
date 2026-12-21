# Quick sort

Sort integers with quick sort. The pivot is the last value of the span you are sorting, and values equal to the pivot go on its right.

## What you return

Return a new list in ascending numeric order. Keep every copy of a repeated value.

Leave `values` unchanged, including when it is already sorted or empty. The returned list is a different object. An empty input returns a new empty list, not the caller's list.

The order is numeric. It is not the order of the pivots you picked, except that a pivot ends up where numeric order puts it.

## How the sort works

Sort a working copy. On each span of that copy, the pivot is the last value in the span. Split the other values in the span. Values strictly less than the pivot go on its left. Values greater than or equal to the pivot go on its right. Then sort those two sides the same way. After the split, the pivot is already in its final place.

Values equal to the pivot do not go on the left. They are not a third strip of their own between the two sides. They sit on the right, with the greater values.

A span of equal values then has an empty left side. The pivot is the first value of that span, and every other copy is on the right. The right side is one value shorter than the span was.

A list of 1500 equal values has to return a new list of those 1500 values. Nested calls, one per value, run past Python's default call stack on that list. Deepen the limit, or sort that run without one nested call per value.

## Contract

```python
def quick_sort(values: list[int]) -> list[int]:
```

```javascript
export function quickSort(values) {}
```

Implement the sort in your sheet. The tests read the whole file, comments included.

- In `solution.py`, the tests reject `sorted(`, `.sort(`, and `heapq`.
- In `solution.js`, the tests reject `.sort(` and `.toSorted(`.

## Examples

```python
quick_sort([5, 1, 4, 2, 3]) == [1, 2, 3, 4, 5]
quick_sort([3, 3, 1]) == [1, 3, 3]
quick_sort([2, -1, 2]) == [-1, 2, 2]
quick_sort([]) == []
```

`[3, 3, 1]` keeps both copies of `3`. The caller's list stays `[3, 3, 1]`. The result is a new list.

`[1, 2, 3]` is already sorted. Return a new list, not the input object. Negatives sort by value: `[-2, 0, -2, 5, 3]` returns `[-2, -2, 0, 3, 5]`. A list of 1500 copies of `7` returns a new list of 1500 copies of `7`.

## Constraints

- `0 <= len(values) <= 100_000` on typical inputs.
- Use the last value of each range as its pivot. Values equal to the pivot belong on the greater-or-equal side.

## In the interview

How does your implementation behave on sorted input and on a list of identical values? What is the maximum call-stack depth in each case?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 67
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
