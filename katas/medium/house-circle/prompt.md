# House circle

`values` are nonnegative. Take a subset whose neighbors are not both taken, and return the best sum. Quiet sum, kata 76, is this problem on a line. Here the first and last houses are neighbors.
Do not take both ends. One house returns that house. An empty list returns 0. Two houses return the larger one, because they are neighbors on the circle.

## Contract

```python
def house_circle(values: list[int]) -> int:
```

```javascript
export function houseCircle(values) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
house_circle([2, 3, 2]) == 3
house_circle([1, 2, 3, 1]) == 4
house_circle([5]) == 5
house_circle([]) == 0
```

On a line, `[2, 3, 2]` could take both 2s and total 4. On the circle those two 2s are neighbors, so the best is the middle 3. `[1, 2, 3, 1]` can take the first 1 and the 3, which are not neighbors, and that sum is 4.

## Constraints

- Up to `100_000` houses. Values are nonnegative.
- One pass over two lines is the aim.
- Return the sum. Do not change `values`.

## In the interview

Quiet sum allows both ends on a line. Why do you solve two lines here, and which house is missing from each?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 136
```
