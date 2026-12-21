# Three sum

Return every distinct triplet of values that sums to zero. Each triplet uses three different positions in the list.

## What you are choosing

A position is a zero-based index. The first value sits at index 0.

A triplet is three values taken from three different indexes. Those values add up to 0. One triplet cannot use the same index twice. A value may appear two or three times in a triplet only when the input contains that many copies.

You return values, not indexes. If several index choices produce the same three values, return that triplet once.

Judge each triplet on its own. The triplets do not have to use different indexes from each other. One copy of a value may take part in more than one triplet.

Inside a triplet, list the values from smallest to largest. That order is numeric. It is not the order of the indexes.

Order the triplets the same way: by the first value, then the second, then the third. That order is not the order in which you found them.

Return `[]` when none qualify. Leave the input list in its original order.

## Contract

```python
def three_sum(values: list[int]) -> list[list[int]]:
```

```javascript
export function threeSum(values) {}
```

## Examples

```python
three_sum([-1, 0, 1, 2, -1, -4]) == [[-1, -1, 2], [-1, 0, 1]]
three_sum([]) == []
three_sum([0, 0]) == []
three_sum([0, 0, 0]) == [[0, 0, 0]]
three_sum([0, 0, 0, 0]) == [[0, 0, 0]]
three_sum([1, 2, 3]) == []
three_sum([-2, 0, 0, 2, 2]) == [[-2, 0, 2]]
three_sum([-2, -2, 0, 0, 0, 2, 2]) == [[-2, 0, 2], [0, 0, 0]]
three_sum([1, -1, 0, 0, 1, -1]) == [[-1, 0, 1]]
```

The first list has two copies of `-1`, so `[-1, -1, 2]` is allowed. `[-1, 0, 1]` is allowed too. `[-1, -1, 2]` comes first because its second value, `-1`, is smaller than `0`.

Two zeros are only two positions, so they do not make a triplet. Three zeros do. Four zeros still make one triplet of values, not two.

In `[-2, -2, 0, 0, 0, 2, 2]`, both `[-2, 0, 2]` and `[0, 0, 0]` are possible. Do not drop one so the other can keep the indexes. There are many ways to pick `-1`, `0`, and `1` from the last list. They are one triplet.

## Constraints

- `0 <= len(values) <= 3_000`
- Aim for O(n²) time.

## In the interview

Suppose the caller wants every distinct triplet of indices. How many results would a list of `n` zeros produce? What does that imply for running time?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 23
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
