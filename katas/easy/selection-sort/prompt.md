# Selection sort

Implement selection sort. Return a new list of the same integers in nondecreasing order.

## What the words mean

Nondecreasing means each value is less than or equal to the next. Equal values count as in order. It does not mean strictly increasing, and it does not mean the order the values arrived in.

Numeric order puts a negative before zero and zero before a positive. `-2` comes before `0`. `0` comes before `5`.

The result has one entry for every input entry. Repeated values stay repeated. You do not drop a duplicate, and you do not add a value that was not there.

Leave `values` unchanged. The result is a new list. Returning the same list object fails, including when the input is empty and when it is already sorted.

Selection sort gets there on that new list from front to back. The first slot receives the smallest value in the list, by trading places with whatever is there. Each later slot receives the smallest value still sitting at that slot or after it. The prefix behind the slot is finished. A list that arrived already sorted still gets those searches. The cost does not collapse just because the values were in order.

Two equal values are indistinguishable in the result. The tests only see the numbers, not which copy kept an earlier position.

The tests read `solution.py` and reject `sorted(`, `.sort(`, and `heapq`. The tests read `solution.js` and reject `.sort(` and `.toSorted(`.

## Contract

```python
def selection_sort(values: list[int]) -> list[int]:
```

```javascript
export function selectionSort(values) {}
```

Return the new list. An empty input returns a new empty list.

## Examples

```python
selection_sort([5, 1, 4, 2]) == [1, 2, 4, 5]
selection_sort([3, 3, 1]) == [1, 3, 3]
```

`[5, 1, 4, 2]` returns `[1, 2, 4, 5]`. The list you passed is still `[5, 1, 4, 2]`.

`[3, 3, 1]` returns `[1, 3, 3]`. Both `3`s stay.

`[]` returns a new `[]`. `[1]` returns a new `[1]`.

`[2, 1]` returns `[1, 2]`. `[1, 2, 2, 1]` returns `[1, 1, 2, 2]`.

`[5, 4, 3, 2, 1]` returns `[1, 2, 3, 4, 5]`. `[1, 2, 3]` returns a new `[1, 2, 3]`, and the input is unchanged.

`[-2, 0, -2, 5, 3]` returns `[-2, -2, 0, 3, 5]`. `[3, 3, 3]` returns `[3, 3, 3]`.

A reversed run from `39` down to `0` returns `0` through `39` in a new list. The block `[4, -3, 4, 0, -3, 8, 1, 2]`, repeated six times, returns those values in nondecreasing order. The input list is unchanged. A list of 50 values is checked the same way.

## Constraints

- `0 <= len(values) <= 1_000`
- Expect O(n²) comparisons even on sorted input.

## In the interview

Suppose writes are expensive. How many swaps can your implementation make? Would two equal values always keep their original order?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 16
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
