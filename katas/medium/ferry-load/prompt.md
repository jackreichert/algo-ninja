# Ferry load

A ferry makes one crossing per day. Find the smallest weight limit that lets it carry all the packages in at most `days` crossings.

## Contract

```python
def ferry_load(weights: list[int], days: int) -> int:
```

```javascript
export function ferryLoad(weights, days) {}
```

Return the minimum capacity as an integer. Each load consists of consecutive packages starting with the first one still waiting. Packages must stay in order and cannot be split. The total weight on each crossing may equal the capacity.

Raise `ValueError` if `weights` is empty, any weight is below 1, or `days` is outside `1 .. len(weights)`. Leave `weights` unchanged.

In JavaScript, throw `Error` for `ValueError`.

## Examples

`ferry_load([1, 2, 3, 4, 5], 3)` is `6`. One schedule ships `[1, 2, 3]`, then `[4]`, then `[5]`.

Capacity `5` needs four days, so it is too small.

`ferry_load([1, 2, 3, 4, 5], 1)` is `15`.

`ferry_load([1, 2, 3, 4, 5], 5)` is `5`.

`ferry_load([3, 2, 2, 4, 1, 4], 3)` is `6`.

## Constraints

- Up to a few hundred packages.
- Each weight is at most a million.
- Do not try every possible capacity one by one.

## In the interview

How would you demonstrate that your result is the smallest possible capacity? Would allowing packages to change order affect that argument?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 31
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
