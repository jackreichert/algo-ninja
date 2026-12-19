# Lightest span

Towns are numbered `0` through `towns - 1`. Each road runs both ways and has a weight. A span connects every town and has no cycle. Return the smallest total weight of any span. Return `None` when the roads do not connect every town.

## Contract

```python
def lightest_span(towns: int, roads: list[list[int]]) -> int | None:
```

```javascript
export function lightestSpan(towns, roads) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

Each road is `[from, to, weight]`. A weight may be negative. One town and no roads has total 0.

`towns < 1` raises `ValueError`. A road that is not three integers, or a town id out of range, raises `ValueError`.

Kata 58 builds union-find. A small one written here is fine.

Do not change `roads`.

## Examples

```python
lightest_span(3, [[0, 1, 1], [1, 2, 2], [0, 2, 9]]) == 3
lightest_span(2, []) is None
lightest_span(1, []) == 0
```

The span uses the roads of weight 1 and 2. The road of weight 9 would close a cycle.

## Constraints

- Up to a few thousand towns and roads.
- Sort the roads, then walk them once.

## In the interview

Several spans share the winning total. What extra key, besides the weight, makes the set of roads you keep deterministic?

```bash
uv run dojo test 60
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
