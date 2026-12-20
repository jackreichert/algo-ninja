# Bucket sort

Implement bucket sort for non-negative integers.

## Contract

```python
def bucket_sort(values: list[int]) -> list[int]:
```

```javascript
export function bucketSort(values) {}
```

Return a new list in ascending order, keeping every occurrence of each value. Leave `values` unchanged, even when it is already in order or empty.

Implement the sort in your sheet. The tests check the entire source, including comments.

- In `solution.py`, avoid `sorted(`, `.sort(` and `heapq`.
- In `solution.js`, avoid `.sort(` and `.toSorted(`.

In JavaScript, throw `Error` for `ValueError`.

## Examples

```python
bucket_sort([8, 1, 4, 9, 2]) == [1, 2, 4, 8, 9]
bucket_sort([0, 0, 3]) == [0, 0, 3]
```

## Constraints

- `0 <= len(values) <= 100_000`
- Every value is `>= 0`. A negative raises `ValueError`.
- Use `len(values)` buckets. Sort a bucket with insertion sort.

## In the interview

What input distribution would give your implementation its worst running time? How would you test that prediction?

```bash
uv run dojo test 70
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
