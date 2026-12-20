# Lightest span

Choose roads that connect every town without forming a cycle. Return the smallest possible total weight of those roads.

## Contract

```python
def lightest_span(towns: int, roads: list[list[int]]) -> int | None:
```

```javascript
export function lightestSpan(towns, roads) {}
```

Towns are numbered `0` through `towns - 1`. Each road `[from, to, weight]` runs both ways. Weights can be negative.

Return `None` if the towns cannot all be connected. One town needs no roads and costs `0`.

Raise `ValueError` if `towns < 1`, if a road is not a triple of integers, or if either endpoint is out of range. Leave `roads` unchanged.

In JavaScript, use `null` for `None` and throw `Error` for `ValueError`.

## Examples

```python
lightest_span(3, [[0, 1, 1], [1, 2, 2], [0, 2, 9]]) == 3
lightest_span(2, []) is None
lightest_span(1, []) == 0
```

The span uses the roads of weight 1 and 2. The road of weight 9 would close a cycle.

## Constraints

- Up to a few thousand towns and roads.
- Use one pass over the roads after sorting them.

## In the interview

If several spans have the same minimum weight, how would you specify which roads to return so that reordering the input never changes the answer?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 60
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
