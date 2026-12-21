# Bucket sort

Sort non-negative integers with bucket sort. Use one bucket per input value, and sort each bucket with insertion sort.

## What you return

Return a new list in ascending numeric order. Keep every copy of a repeated value.

Leave `values` unchanged, including when it is already sorted or empty. The returned list is a different object. An empty input returns a new empty list. An empty input has no buckets.

The order is numeric. It is not the order of the buckets' first inserts, except that earlier buckets hold smaller values and you join the buckets from first to last.

A negative value raises `ValueError`. Do not place it in a bucket. Do not change the caller's list on the way to the error.

## How the sort works

Let `n` be the length of the list, and let `high` be the largest value. Make `n` buckets, numbered `0` through `n - 1`. That is one bucket per input value, not one bucket per distinct value. Several values may land in one bucket. Some buckets may stay empty.

Put value `v` into the bucket at the integer quotient of `v * n` divided by `high + 1`, dropping the fraction. That index is at least 0 and at most `n - 1`. The largest value lands in the last bucket. Every `0` lands in bucket 0. When `high` is 0, every value is 0, the quotient is 0, and all of them go in bucket 0.

Sort each bucket with insertion sort. Walk the bucket from left to right. The part you have already walked stays in nondecreasing order. Take the next value and slide it left past any larger value already in that part, until it sits after a smaller or equal value. Equal values keep the order they had in the bucket. Do not call the language's sort on the bucket.

Join bucket 0 through bucket `n - 1`. An empty bucket adds nothing.

## Contract

```python
def bucket_sort(values: list[int]) -> list[int]:
```

```javascript
export function bucketSort(values) {}
```

Implement the sort in your sheet. The tests read the whole file, comments included.

- In `solution.py`, the tests reject `sorted(`, `.sort(`, and `heapq`.
- In `solution.js`, the tests reject `.sort(` and `.toSorted(`.

In JavaScript, throw `Error` for `ValueError`.

## Examples

```python
bucket_sort([8, 1, 4, 9, 2]) == [1, 2, 4, 8, 9]
bucket_sort([0, 0, 3]) == [0, 0, 3]
bucket_sort([]) == []
```

`[8, 1, 4, 9, 2]` has length 5 and largest value 9. Divide `v * 5` by 10 and drop the fraction. `9 * 5 / 10` is 4.5, which drops to 4, the last bucket. It does not round up to 5. The buckets are `[1]`, `[2]`, `[4]`, `[]`, `[8, 9]`. Insertion sort leaves `[8, 9]` in that order. Joining them gives `[1, 2, 4, 8, 9]`.

`[0, 0, 3]` has length 3 and largest value 3. Both zeros go in bucket 0. `3` goes in the last bucket. The middle bucket is empty. The result keeps both zeros.

The caller's list stays as it was. `[1, 2, 3, 4]` returns a new list in that order, not the input object. `[0]` returns a new list `[0]`.

`bucket_sort([-1, 2])` raises. `bucket_sort([1, -1])` raises. A negative anywhere in the list is an error.

## Constraints

- `0 <= len(values) <= 100_000`
- Every value is `>= 0`. A negative raises `ValueError`.
- Use `len(values)` buckets. Sort a bucket with insertion sort.

## In the interview

What input distribution would give your implementation its worst running time? How would you test that prediction?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 70
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
