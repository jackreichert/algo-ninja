# Rising run

Return the length of the longest strictly increasing run you can pick from `values`.

## What a run is

A run is a subsequence. You pick values from left to right. You may skip values. You may not reorder them. A value taken from the right of another cannot be placed before it.

Each picked value must be greater than the picked value before it. Equal values do not count as greater. One value by itself is a run of length 1.

The numbers do not have to sit next to each other in the input. A falling stretch of neighbors can still hide a longer run that skips.

Return the length, not the values.

## Contract

```python
def rising_run(values: list[int]) -> int:
```

```javascript
export function risingRun(values) {}
```

Return `0` for an empty list. Return `1` when the longest run uses one value. That includes a list whose values never rise, and a list of equal values.

## Examples

```text
3, 1, 2, 1, 8
   1  2     8
```

```python
rising_run([3, 1, 2, 1, 8]) == 3
rising_run([1, 2, 2, 3]) == 3
rising_run([5, 4, 3]) == 1
rising_run([]) == 0
rising_run([1, 3, 2, 4]) == 3
rising_run([1, 1, 1]) == 1
```

`1`, then `2`, then `8` is a run of length 3. The opening `3` is skipped. The later `1` is skipped. `3` then `8` is only length 2.

`1, 2, 2, 3` cannot use both `2`s. One of them, with `1` and `3`, has length 3.

`5, 4, 3` never rises. The longest run is any single value. Sorting it would look longer, and that order is not allowed.

`1, 3, 2, 4` has two runs of length 3: `1, 3, 4` and `1, 2, 4`. `3` then `2` is not a rise. `1, 1, 1` stays at length 1.

## Constraints

- Leave the input data unchanged.
- `0 <= len(values) <= 100_000`
- Aim for O(n log n) time.

## In the interview

If the caller also wanted one longest run, how would that change your memory requirements? How would you handle ties?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 77
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
