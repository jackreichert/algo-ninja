# Bridge roads

Towns are numbered `0` through `towns - 1`. `roads` are undirected pairs `[u, v]`. A bridge is a road that is not inside any cycle. Return the bridges as `[lo, hi]` pairs, sorted lexicographically.

Extra road, kata 59, finds a redundant edge. This finds the edges whose removal disconnects the graph. Parallel edges form a cycle, so they are not bridges. The graph may be disconnected.

## Contract

```python
def bridge_roads(towns: int, roads: list[list[int]]) -> list[list[int]]:
```

```javascript
export function bridgeRoads(towns, roads) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
bridge_roads(4, [[0, 1], [1, 2], [2, 0], [1, 3]]) == [[1, 3]]
bridge_roads(2, [[0, 1], [0, 1]]) == []
```

The triangle `0-1-2` has a way around every edge, so none of those roads is a bridge. `1-3` has no second path, so it is the only bridge. Two copies of the same road are a cycle of two, so the result is empty.

## Constraints

- Roads are undirected. Store each bridge once, with the smaller town first.
- Sort the pairs by the first town, then the second.
- A town with no road is not a bridge. Isolated towns add nothing.

## In the interview

Extra road looks for an edge that joins a town to its own group. What time stamp tells you an edge is the only way back to an ancestor?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 110
```
