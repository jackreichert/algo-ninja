# Rising run

Return the length of the longest strictly increasing subsequence of `values`.

## Contract

```python
def rising_run(values: list[int]) -> int:
```

```javascript
export function risingRun(values) {}
```

You may skip values but must preserve their input order. Each chosen value must be greater than the previous one. Equal values cannot extend a run.

Return `0` for empty input and `1` for a single value.

## Examples

```python
rising_run([3, 1, 2, 1, 8]) == 3
rising_run([1, 2, 2, 3]) == 3
rising_run([5, 4, 3]) == 1
rising_run([]) == 0
```

`1, 2, 8` is a run of length 3. `1, 2, 2, 3` cannot use both 2s.

## Constraints

- `0 <= len(values) <= 100_000`
- Aim for O(n log n) time.

## In the interview

If the caller also wanted one longest run, how would that change your memory requirements? How would you handle ties?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 77
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
