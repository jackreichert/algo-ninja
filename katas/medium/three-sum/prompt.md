# Three sum

Return every distinct triplet of values that sums to zero. Each triplet must use three different input positions.

## Contract

```python
def three_sum(values: list[int]) -> list[list[int]]:
```

```javascript
export function threeSum(values) {}
```

A value can occur twice or three times in a triplet only if the input contains that many copies. Different triplets may reuse positions. Return each triplet of values only once.

Within a triplet, list values from smallest to largest. Order the triplets numerically by first value, breaking ties by second value and then third value. Return `[]` if none qualify. Leave `values` unchanged.

## Examples

```python
three_sum([-1, 0, 1, 2, -1, -4]) == [[-1, -1, 2], [-1, 0, 1]]
three_sum([]) == []
three_sum([0, 0, 0]) == [[0, 0, 0]]
three_sum([0, 0, 0, 0]) == [[0, 0, 0]]
three_sum([1, 2, 3]) == []
three_sum([-2, 0, 0, 2, 2]) == [[-2, 0, 2]]
```

The first input has two copies of `-1`, so `[-1, -1, 2]` is valid. Four zeros still yield just one distinct triplet of values.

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
