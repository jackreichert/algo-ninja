# Egg trials

You have `eggs` identical eggs and a building of `floors` floors. A drop either breaks the egg or it does not. You need the critical floor: the lowest floor from which a drop breaks. Return the fewest trials that guarantee you find it, even in the worst building.

This is not the number of trials on a lucky path. Every strategy has a worst case, and you want the strategy whose worst case is smallest. With one egg you must walk floor by floor, so the answer is the number of floors. Zero floors need no trial.

## Contract

```python
def egg_trials(eggs: int, floors: int) -> int:
```

```javascript
export function eggTrials(eggs, floors) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
egg_trials(1, 2) == 2
egg_trials(2, 6) == 3
egg_trials(3, 14) == 4
```

Two eggs and six floors are not solved by binary search. A broken egg leaves you one egg, and one egg can only walk. Dropping so that the worst branch has length 3 covers exactly `1 + 2 + 3 = 6` floors. Three eggs and four trials cover 14 floors, which is why `(3, 14)` is 4 and not 3.

## Constraints

- `eggs` and `floors` are nonnegative integers.
- One egg forces a linear walk: the answer equals `floors`.
- The answer is the minimum worst-case number of drops, not the average.

## In the interview

Binary search minimizes the height of the search only while every drop leaves you as many eggs as you started with. What replaces the midpoint once a broken egg must be paid for?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 150
```
