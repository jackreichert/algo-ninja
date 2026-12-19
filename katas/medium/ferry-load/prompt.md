# Ferry load

Packages must cross in the order given. One ferry has `days` days. Each day it takes a prefix of what remains, and that day's weight cannot pass the capacity. Find the smallest capacity that finishes on time.

## Contract

```python
def ferry_load(weights: list[int], days: int) -> int:
```

```javascript
export function ferryLoad(weights, days) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

A package cannot be split, so the capacity is at least the heaviest package. It is at most the sum, which finishes in one day.

Raise `ValueError` when `weights` is empty, any weight is below 1, or `days` is below 1 or above the number of packages.

Do not change `weights`.

## Examples

`ferry_load([1, 2, 3, 4, 5], 3)` is `6`. The days are `1+2+3`, `4`, and `5`.

Capacity `5` needs four days, so it is too small.

`ferry_load([1, 2, 3, 4, 5], 1)` is `15`.

`ferry_load([1, 2, 3, 4, 5], 5)` is `5`.

`ferry_load([3, 2, 2, 4, 1, 4], 3)` is `6`.

## Constraints

- Up to a few hundred packages.
- Each weight is at most a million.
- Search the capacity. Do not scan every candidate from the heaviest package up to the sum.

## In the interview

Explain why a capacity that works also makes every larger capacity feasible. For a fixed capacity, why can starting a new day early never reduce the number of days needed?

```bash
uv run dojo test 31
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
