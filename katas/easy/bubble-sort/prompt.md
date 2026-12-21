# Bubble sort

Implement bubble sort. Return a new list of the same integers in nondecreasing order.

## What the words mean

Nondecreasing means each value is less than or equal to the next. Equal values count as in order. It does not mean strictly increasing, and it does not mean the order the values arrived in.

Numeric order puts a negative before zero and zero before a positive. `-2` comes before `0`. `0` comes before `5`.

The result has one entry for every input entry. Two `3`s in the input are two `3`s in the result. You do not drop a duplicate, and you do not add a value that was not there.

Leave `values` unchanged. The result is a new list. Returning the same list object fails, including when the input is empty and when it is already sorted.

Bubble sort gets there by comparing neighbors on that new list. When a value is greater than the next one, the two trade places. One walk from the front to the back is a pass. Walk again until a pass trades nothing. A list that is already nondecreasing finishes in that one pass.

The tests read `solution.py` and reject `sorted(`, `.sort(`, and `heapq`. The tests read `solution.js` and reject `.sort(` and `.toSorted(`.

## Contract

```python
def bubble_sort(values: list[int]) -> list[int]:
```

```javascript
export function bubbleSort(values) {}
```

Return the new list. An empty input returns a new empty list.

## Examples

```python
bubble_sort([5, 1, 4, 2]) == [1, 2, 4, 5]
bubble_sort([]) == []
```

`[5, 1, 4, 2]` returns `[1, 2, 4, 5]`. The list you passed is still `[5, 1, 4, 2]`.

`[]` returns a new `[]`. `[1]` returns a new `[1]`.

`[2, 1]` returns `[1, 2]`. `[1, 2, 2, 1]` returns `[1, 1, 2, 2]`. Both `2`s stay, and both `1`s stay.

`[5, 4, 3, 2, 1]` returns `[1, 2, 3, 4, 5]`. `[1, 2, 3]` is already sorted. The result is a new `[1, 2, 3]`, and the input list is unchanged.

`[-2, 0, -2, 5, 3]` returns `[-2, -2, 0, 3, 5]`. `[3, 3, 3]` returns `[3, 3, 3]`.

A list of 50 values is checked the same way: a new list, nondecreasing, and the input left as it arrived.

## Constraints

- `0 <= len(values) <= 1_000`
- Aim for O(n²) comparisons in the worst case and a single pass on sorted input.

## In the interview

Compare `[2, 3, 4, 5, 1]` and `[5, 1, 2, 3, 4]`. How many comparisons and swaps does your implementation make for each?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 15
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
