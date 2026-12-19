# Even pack

Each weight may be used once. Decide whether the weights can be split into two groups with the same sum.

## Contract

```python
def even_pack(weights: list[int]) -> bool:
```

```javascript
export function evenPack(weights) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

Weights are zero or more. Raise `ValueError` when a weight is negative. An empty list can be split: both groups are empty. A list whose sum is odd cannot.

## Examples

```python
even_pack([1, 2, 3]) is True
even_pack([1, 2, 5]) is False
even_pack([]) is True
```

`1 + 2` matches `3`. `1 + 2 + 5` is odd, so no split exists. `1, 5, 6` splits as `1 + 5` and `6`.

## Constraints

- `0 <= len(weights) <= 200`
- Each weight is at most `100`.
- Aim for time proportional to the count times the total sum.

## In the interview

A weight may be reused, and you want the fewest weights that sum to a target. Which table from the coin kata answers that, and why does this one refuse a reuse?

```bash
uv run dojo test 79
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
