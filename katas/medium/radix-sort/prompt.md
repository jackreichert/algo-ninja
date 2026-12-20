# Radix sort

Implement decimal radix sort for non-negative integers.

## Contract

```python
def radix_sort(values: list[int]) -> list[int]:
```

```javascript
export function radixSort(values) {}
```

Return a new list in ascending order, keeping every occurrence of each value. Leave `values` unchanged, even when it is already in order or empty.

Implement the sort in your sheet. The tests check the entire source, including comments.

- In `solution.py`, avoid `sorted(`, `.sort(` and `heapq`.
- In `solution.js`, avoid `.sort(` and `.toSorted(`.

In JavaScript, throw `Error` for `ValueError`.

## Examples

```python
radix_sort([32, 5, 41, 8]) == [5, 8, 32, 41]
radix_sort([0, 10, 2]) == [0, 2, 10]
```

In the second example, `2` precedes `10` because the order is numeric.

## Constraints

- `0 <= len(values) <= 100_000`
- Every value is `>= 0`. A negative raises `ValueError`.
- Aim for O(d (n + 10)), where d is the number of digits in the largest value.
- Use the least-significant-digit variant with stable counting sort for each digit.

## In the interview

How would processing two digits per pass affect your time and space costs?

```bash
uv run dojo test 69
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
