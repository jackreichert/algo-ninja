# Skyline

`buildings` is a list of `[left, right, height]`. Return the key points `[x, height]` of the upper silhouette, from left to right.

The right edge is exclusive: the height drops at `right`, not after it. Skip a point that does not change the current height. The outline ends at height `0` when the last building stops. This is not a list of the input rectangles.

## Contract

```python
def skyline(buildings: list[list[int]]) -> list[list[int]]:
```

```javascript
export function skyline(buildings) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
skyline([[2, 9, 10], [3, 7, 15], [5, 12, 12], [15, 20, 10], [19, 24, 8]]) == [[2, 10], [3, 15], [7, 12], [12, 0], [15, 10], [20, 8], [24, 0]]
```

Height becomes `10` at `x = 2` and `15` at `x = 3`. At `x = 7` the tall building ends and the outline falls to `12`, not to `10`, because `[5, 12, 12]` is still standing. At `x = 9` the height stays `12`, so that point is omitted. The ground shows at `12` and again at `24`.

## Constraints

- `left < right`, and heights are positive.
- Up to `10_000` buildings. Edges may share an `x`.
- Leave `buildings` unchanged. An empty list returns `[]`.

## In the interview

A building starts and another ends at the same `x`. Why must you apply every event at that `x` before you record the height?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 186
```
