# Heap sort

Sort integers with heap sort. The heap is a max-heap.

## What you return

Return a new list in ascending numeric order. Keep every copy of a repeated value. `2` and `2` both stay.

Leave `values` unchanged, including when it is already sorted or empty. The returned list is a different object. An empty input returns a new empty list, not the same list the caller passed in.

The order is numeric. It is not the order the values had in the heap before the last extraction, and it is not the input order.

## How the sort works

Copy the input once. That copy is the list you return. Besides that copy, use only a handful of variables. Do the rearranging inside the copy.

A max-heap is a binary tree stored in a list, in level order from left to right, starting at index 0. Index 0 is the root. The left child of index `i` is at `2 * i + 1`, and the right child is at `2 * i + 2`, when that index exists. Every parent is greater than or equal to each of its children. The largest value is the root. Equal values may be parent and child.

Turn the copy into a max-heap. Then move the largest remaining value to the end of the unsorted region: swap the root with the last unsorted index, shrink the unsorted region by one, and repair the parent rule inside what is still unsorted. Repeat until one unsorted value is left. The copy is then in ascending order.

Repairing means the root of the unsorted region may now be smaller than a child. Swap it with its larger child, and keep doing that until it is greater than or equal to both children, or it has no children. Do those swaps inside the copy.

## Contract

```python
def heap_sort(values: list[int]) -> list[int]:
```

```javascript
export function heapSort(values) {}
```

Implement the sort in your sheet. The tests read the whole file, comments included.

- In `solution.py`, the tests reject `sorted(`, `.sort(`, and `heapq`.
- In `solution.js`, the tests reject `.sort(` and `.toSorted(`.

## Examples

```python
heap_sort([5, 1, 4, 2, 3]) == [1, 2, 3, 4, 5]
heap_sort([3, 1, 2]) == [1, 2, 3]
heap_sort([2, -1, 2]) == [-1, 2, 2]
heap_sort([]) == []
```

`[2, -1, 2]` keeps both copies of `2`. The caller's list is still `[2, -1, 2]`. The result is a new list.

`[1, 2, 3]` is already sorted. Return a new list `[1, 2, 3]`, not the input object. `[3, 3, 3]` returns a new list of three `3`s. Negatives sort by value: `[-2, 0, -2, 5, 3]` returns `[-2, -2, 0, 3, 5]`.

## Constraints

- `0 <= len(values) <= 100_000`
- Aim for O(n log n) time and O(1) extra memory on the working copy.

## In the interview

How much time does your implementation spend building the heap? Justify the bound separately from the rest of the sort.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 61
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
