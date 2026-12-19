# Strong circles

Towns are numbered `0` through `towns - 1`. Each road runs one way. A circle is a set of towns where every town can reach every other town in the set by following roads. Return the circles.

## Contract

```python
def strong_circles(towns: int, roads: list[list[int]]) -> list[list[int]]:
```

```javascript
export function strongCircles(towns, roads) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

Sort the towns inside each circle. Sort the circles by their smallest town.

A town with no road is a circle by itself. `towns < 1` raises `ValueError`. A road that is not two integer town ids in range raises `ValueError`.

Do not change `roads`.

## Examples

```python
strong_circles(4, [[0, 1], [1, 2], [2, 0], [1, 3]]) == [[0, 1, 2], [3]]
strong_circles(1, []) == [[0]]
```

Towns 0, 1, and 2 reach one another. Town 3 does not reach them.

## Constraints

- Up to a few thousand towns and roads.
- Two walks over the roads. O(towns + roads) time.

## In the interview

The roads are the calls in a program. A circle is a set of functions that recurse into each other. What would you hand back besides the sets?

```bash
uv run dojo test 57
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
