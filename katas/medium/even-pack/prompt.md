# Even pack

Return whether all the weights can be divided into two groups with equal totals.

## Contract

```python
def even_pack(weights: list[int]) -> bool:
```

```javascript
export function evenPack(weights) {}
```

Assign each input position to exactly one group. Equal weights at different positions count as separate items. The groups may differ in size and may be empty. Empty input gives two totals of zero.

Raise `ValueError` if any weight is negative.

In JavaScript, throw `Error` for `ValueError`.

## Examples

```python
even_pack([1, 2, 3]) is True
even_pack([1, 2, 5]) is False
even_pack([]) is True
```

For `[1, 2, 3]`, `1 + 2` matches `3`. For `[1, 2, 5]`, the total is `8`, but the item weighing `5` alone outweighs the other two together. `[1, 5, 6]` splits into `[1, 5]` and `[6]`.

## Constraints

- `0 <= len(weights) <= 200`
- Each weight is at most `100`.
- Aim for time proportional to the count times the total sum.

## In the interview

If the groups also had to contain the same number of items, which examples would change? How would you enforce that condition?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 79
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
