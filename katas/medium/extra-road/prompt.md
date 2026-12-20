# Extra road

Roads open in the order listed. Return the road that first creates a cycle, even if more roads open later.

## Contract

```python
def extra_road(towns: int, roads: list[list[int]]) -> list[int]:
```

```javascript
export function extraRoad(towns, roads) {}
```

Towns are numbered `0` through `towns - 1`. A road `[a, b]` runs both ways. A repeated road or a road from a town to itself can close a cycle.

Return a new list containing the two town IDs in their original order. Leave `roads` unchanged.

Raise `ValueError` if any of these conditions holds, including after the cycle appears.

- `towns < 1` or the number of roads differs from `towns`.
- A road has the wrong length, a non-integer ID or an out-of-range ID.
- More than one road closes a cycle, or some towns remain disconnected after all roads open.

In JavaScript, throw `Error` for `ValueError`.

## Examples

For four towns, consider `[[0, 1], [1, 2], [2, 0], [2, 3]]`. The extra road is `[2, 0]` because `0–1–2–0` forms a cycle.

`[[0, 1], [1, 2], [0, 2], [2, 3]]` returns `[0, 2]`. The extra road is not always the last one.

For two towns, `[[0, 1], [0, 1]]` returns `[0, 1]`.

## Constraints

- Up to a few thousand towns.
- Use union-find. Both languages’ tests look for `parent` in the source.

## In the interview

If you had to return every road in the cycle, how would that change your time and space costs?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 59
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
