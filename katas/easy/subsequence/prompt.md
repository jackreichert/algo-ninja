# Subsequence

Can you obtain `sequence` by deleting zero or more elements from `values`, without changing the order of what remains?

## What the words mean

`values` and `sequence` are lists of integers. They may contain negatives, zeros, and repeated numbers.

Deleting an element takes it out of `values`. The elements you do not delete stay in their old order. You do not sort them. You do not swap them. You may delete nothing. You may delete everything.

The result of those deletions is a subsequence. It is not a slice. A slice would have to be a solid block of neighbors. A subsequence may skip elements that sit between the ones you keep.

It is also not a bag of values. The order has to match `sequence`. Each entry in `sequence` needs its own position in `values`. One position cannot satisfy two entries, even when the number there happens to equal both.

An empty `sequence` asks you to keep nothing. That matches any `values`, including an empty list. An empty `values` can match only an empty `sequence`.

## Contract

```python
def contains_subsequence(values: list[int], sequence: list[int]) -> bool:
```

```javascript
export function containsSubsequence(values, sequence) {}
```

Return true when `sequence` is a subsequence of `values`. Otherwise return false. Python uses `True` and `False`. JavaScript uses `true` and `false`.

## Examples

```python
contains_subsequence([5, 1, 22, 25, 6, -1, 8, 10], [1, 6, -1, 10]) is True
contains_subsequence([5, 1, 22, 25, 6, -1, 8, 10], [1, 6, 10, -1]) is False
contains_subsequence([1, 2, 3], []) is True
contains_subsequence([], [1]) is False
```

`values` is `[5, 1, 22, 25, 6, -1, 8, 10]`.

`[1, 6, -1, 10]` is true. One way to choose positions is the `1`, then the later `6`, then the later `-1`, then the later `10`. The `5`, `22`, `25`, and `8` are skipped. Each chosen position is to the right of the one before it.

`[1, 6, 10, -1]` is false. After the only `10`, there is no `-1`. The `-1` in `values` sits before that `10`, and you cannot move it.

`[1, 2, 3]` contains `[]`. Keeping nothing leaves the empty sequence. `[]` contains `[]` for the same reason. `[]` does not contain `[1]`. There is no position to take the `1` from.

`[1, 1, 1, 1]` contains `[1, 1]`. Those two entries take two different positions, even though both positions hold a `1`.

`[1, 2, 3, 4]` contains `[1, 2, 3, 4]`. Delete nothing.

`[1, 2, 3, 4]` does not contain `[4, 3]`. The only `4` is already past the only `3`.

`[8]` does not contain `[8, 8]`. The single `8` can be used once, not twice.

`[1, 2, 1]` does not contain `[1, 1, 1]`. The list has two `1`s. The `2` is not a `1`.

## Constraints

- Leave the input data unchanged.
- `0 <= len(values), len(sequence) <= 100_000`
- Aim for one pass and O(1) extra memory.

## In the interview

How would you handle a million short queries against the same long list? Discuss the trade-off between preparation time, query time and memory.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 02
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
