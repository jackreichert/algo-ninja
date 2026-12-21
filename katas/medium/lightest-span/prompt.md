# Lightest span

Choose roads that connect every town and contain no cycle. Return the smallest total weight those roads can have.

## What you are given

Towns are numbered `0` through `towns - 1`. A road is `[from, to, weight]`. It runs both ways. The weight is an integer and may be negative.

A span is a set of these roads that connects every town and does not contain a cycle. For one town, the span has no roads and the total is 0. For `towns` towns, a span that connects them all with no cycle has `towns - 1` roads. If no such set exists, there is no total.

The total is the sum of the weights you kept. Lightest means the smallest sum. A negative weight is lighter than zero. It is not a hop count, and it is not the largest weight. Do not replace a negative weight with its absolute value.

The answer is that sum, not the list of roads. Several different sets can share the same sum. Any of them is fine, because you return the number.

Sort a copy of the roads from lightest weight to heaviest, then make one pass. Keep a road when its ends are not yet connected. Skip a road when its ends are already connected, because that road would close a cycle. Add the weight of each road you keep. If a town is still unconnected at the end, return `None`. Do not return a partial sum.

Sorting has to copy. Do not reorder the caller's list.

## Contract

```python
def lightest_span(towns: int, roads: list[list[int]]) -> int | None:
```

```javascript
export function lightestSpan(towns, roads) {}
```

Return the smallest total, or `None` when the towns cannot all be connected.

Raise `ValueError` when `towns < 1`, when a road is not three integers, or when either endpoint is outside `0` through `towns - 1`. Leave `roads` unchanged.

In JavaScript, use `null` for `None` and throw `Error` for `ValueError`.

## Examples

```python
lightest_span(3, [[0, 1, 1], [1, 2, 2], [0, 2, 9]]) == 3
lightest_span(2, []) is None
lightest_span(1, []) == 0
```

The roads of weight 1 and 2 connect all three towns. Their sum is 3. The road of weight 9 would close a cycle, so it is not in the sum. It is skipped because the towns are already connected, not because it happens to be last in the list.

```python
lightest_span(3, [[0, 1, 1], [1, 2, 1], [0, 2, 1]]) == 2
lightest_span(2, [[0, 1, -4]]) == -4
lightest_span(3, [[0, 1, 5]]) is None
```

Three roads of weight 1. Any two of them connect the three towns and sum to 2. The third closes a cycle. The result is 2, not 3 and not 1. After the call, the first road is still `[0, 1, 1]`. The caller's list is not rearranged.

The road of weight `-4` is the whole span. The total is `-4`, not `4`.

Three towns and only the road `[0, 1, 5]` leave town 2 out. The result is `None`, not `5`.

`lightest_span(0, [])` raises. `lightest_span(2, [[0, 3, 1]])` raises because town 3 is out of range.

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
