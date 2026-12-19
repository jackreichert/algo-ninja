# Rising run

A rising run is a subsequence that strictly increases. The values do not have to sit next to each other. Return the length of the longest rising run.

## Contract

```python
def rising_run(values: list[int]) -> int:
```

```javascript
export function risingRun(values) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

Equals do not extend a run. An empty list has length 0. One value has length 1.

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
- Aim for O(n log n). The square version, one best length ending at each index, is the slow one to say first.

## In the interview

Return one such run, not only its length. What do you store besides the tails of the runs you are building?

```bash
uv run dojo test 77
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
