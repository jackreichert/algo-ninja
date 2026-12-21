# Insertion sort

Implement insertion sort. Return a new list of the same integers in nondecreasing order.

## What the words mean

Nondecreasing means each value is less than or equal to the next. Equal values count as in order. It does not mean strictly increasing, and it does not mean the order the values arrived in.

Numeric order puts a negative before zero and zero before a positive. `-2` comes before `0`. `0` comes before `5`.

The result has one entry for every input entry. Repeated values stay repeated. You do not drop a duplicate, and you do not add a value that was not there.

Leave `values` unchanged. The result is a new list. Returning the same list object fails, including when the input is empty and when it is already sorted.

Insertion sort gets there by growing an ordered prefix on the new list. Take the next value that is not in the prefix yet. Move it left past values that are greater than it, until the prefix is nondecreasing again. Then take the next value. Nearly sorted input means each value travels only a short distance. A reversed list sends each new value to the front.

The tests read `solution.py` and reject `sorted(`, `.sort(`, and `heapq`. The tests read `solution.js` and reject `.sort(` and `.toSorted(`.

## Contract

```python
def insertion_sort(values: list[int]) -> list[int]:
```

```javascript
export function insertionSort(values) {}
```

Return the new list. An empty input returns a new empty list.

## Examples

```python
insertion_sort([5, 1, 4, 2]) == [1, 2, 4, 5]
insertion_sort([2, 2, 1]) == [1, 2, 2]
```

`[5, 1, 4, 2]` returns `[1, 2, 4, 5]`. The list you passed is still `[5, 1, 4, 2]`.

`[2, 2, 1]` returns `[1, 2, 2]`. Both `2`s stay.

`[]` returns a new `[]`. `[1]` returns a new `[1]`.

`[2, 1]` returns `[1, 2]`. `[1, 2, 2, 1]` returns `[1, 1, 2, 2]`.

`[5, 4, 3, 2, 1]` returns `[1, 2, 3, 4, 5]`. `[1, 2, 3]` returns a new `[1, 2, 3]`, and the input is unchanged.

`[-2, 0, -2, 5, 3]` returns `[-2, -2, 0, 3, 5]`. `[3, 3, 3]` returns `[3, 3, 3]`.

A list of 50 values is checked the same way: a new list, nondecreasing, and the input left as it arrived.

## Constraints

- `0 <= len(values) <= 1_000`
- Aim for close to linear time on nearly sorted input.

## In the interview

Compare an already sorted list with a list in reverse order. How do the numbers of comparisons and writes change?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 17
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
