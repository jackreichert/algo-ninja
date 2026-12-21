# Squared sorted

You are given integers in nondecreasing order. Return their squares in nondecreasing order.

## What the words mean

Nondecreasing means each number is less than or equal to the next. Equals may sit together. It does not mean strictly increasing.

The square of a number is that number times itself. `0` squares to `0`. `3` squares to `9`. `-3` also squares to `9`, because a negative times a negative is positive. The sign is gone. The distance from zero remains. `-4` is less than `-1`, but `16` is greater than `1`.

The input order is the order of the original numbers, not the order of their squares. A list of negatives is nondecreasing and still produces squares in the opposite order: the leftmost value is the farthest from zero, so it has the largest square. A list of positives is already in square order. A mixed list can have a large square at either end.

The result is not the input order. It is the squares, written so that each square is less than or equal to the next one. Duplicate squares stay. Two zeros produce two zeros. `-4` and `4` produce two `16`s. You do not drop a repeated value, and you do not add a square that has no input value.

## Contract

```python
def squared_sorted(values: list[int]) -> list[int]:
```

```javascript
export function squaredSorted(values) {}
```

Return a new list with one square per input element. The length matches `values`. Leave `values` unchanged. An empty input returns `[]`.

You may rely on the input already being nondecreasing.

## Examples

```python
squared_sorted([-4, -1, 0, 3, 10]) == [0, 1, 9, 16, 100]
squared_sorted([-7, -3, 2, 3, 11]) == [4, 9, 9, 49, 121]
squared_sorted([]) == []
```

`[-4, -1, 0, 3, 10]` squares to `16, 1, 0, 9, 100` in input order. Nondecreasing order is `[0, 1, 9, 16, 100]`.

`[-7, -3, 2, 3, 11]` squares to `49, 9, 4, 9, 121`. Both `-3` and `3` contribute a `9`. The result is `[4, 9, 9, 49, 121]`.

`[-2, -1, 0, 1, 2]` becomes `[0, 1, 1, 4, 4]`. The two `1`s stay, and the two `4`s stay.

`[1, 2, 3]` is already increasing, and the squares `[1, 4, 9]` are too.

`[-5, -4, -1]` is all negative. The squares in input order are `25, 16, 1`. The result is `[1, 16, 25]`.

`[-4, -2, 0, 0, 2, 4]` becomes `[0, 0, 4, 4, 16, 16]`.

`[]` returns `[]`.

`squared_sorted([-3, -1, 2])` returns `[1, 4, 9]`. The list you passed is still `[-3, -1, 2]`.

## Constraints

- `0 <= len(values) <= 100_000`
- The input is sorted in nondecreasing order.
- Aim for O(n) time.

## In the interview

How would you justify the time bound on a list of all negative values? Does the same argument work when the signs are mixed?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 03
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
