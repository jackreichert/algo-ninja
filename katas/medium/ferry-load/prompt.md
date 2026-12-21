# Ferry load

A ferry makes one crossing per day. Find the smallest weight limit that lets it carry every package in at most `days` crossings.

## How a crossing works

The packages stay in a line. A crossing takes a block from the front of what is still waiting. The block is consecutive. You cannot skip a package, come back for it, or change the order. You cannot split a package across days.

The numbers on one crossing may add up to the limit. They may not go over it.

The limit has to work for some split into at most `days` blocks. Using fewer crossings is allowed. You do not have to use every day.

A limit smaller than the heaviest package never works. That package cannot be split, so it needs a crossing of its own. A limit equal to the sum of the weights always works, even in one day.

Order matters. You are not looking for the limit you could get by rearranging the packages.

```text
packages, in order: 4, 4, 2, 2
days: 2
```

Limit `6` does not work. The first `4` fills a crossing, because the next `4` would make 8. The next crossing can take `4` and `2`. The last `2` needs a third day. Limit `8` works: `[4, 4]` and then `[2, 2]`. If the packages could change order, `[4, 2]` and `[4, 2]` would fit in `6`. They cannot. The result is `8`.

Leave `weights` unchanged.

Raise `ValueError` when `weights` is empty, any weight is below 1, or `days` is outside `1 .. len(weights)`. In JavaScript, throw `Error` for `ValueError`.

## Contract

```python
def ferry_load(weights: list[int], days: int) -> int:
```

```javascript
export function ferryLoad(weights, days) {}
```

Return the minimum limit as an integer.

## Examples

```python
ferry_load([1, 2, 3, 4, 5], 3) == 6
```

`ferry_load([1, 2, 3, 4, 5], 3)` is `6`. One schedule is `[1, 2, 3]`, then `[4]`, then `[5]`. Limit `5` needs four days: `[1, 2]`, `[3]`, `[4]`, `[5]`.

`ferry_load([1, 2, 3, 4, 5], 1)` is `15`, the total.

`ferry_load([1, 2, 3, 4, 5], 5)` is `5`. Each package can have its own day, so the limit is the heaviest package.

`ferry_load([3, 2, 2, 4, 1, 4], 3)` is `6`. One schedule is `[3, 2]`, `[2, 4]`, `[1, 4]`.

`ferry_load([10], 1)` is `10`.

`ferry_load([4, 4, 2, 2], 2)` is `8`.

These calls raise: an empty weight list, a weight of `0`, a negative weight, `days` of `0`, and `days` greater than the number of packages.

## Constraints

- Up to a few hundred packages.
- Each weight is at most a million.
- Any workable limit is at least the heaviest package and at most the total weight. Halve the range of limits you are still considering. Do not try every capacity from small to large.
- The Python tests read `solution.py` and look for `//`. The JavaScript tests read `solution.js` and look for `/ 2` or `>> 1`.

## In the interview

How would you demonstrate that your result is the smallest possible capacity? Would allowing packages to change order affect that argument?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 31
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
