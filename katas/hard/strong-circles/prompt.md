# Strong circles

Group towns by whether they can reach one another using one-way roads.

## Contract

```python
def strong_circles(towns: int, roads: list[list[int]]) -> list[list[int]]:
```

```javascript
export function strongCircles(towns, roads) {}
```

Towns are numbered `0` through `towns - 1`. A road `[a, b]` leads from `a` to `b`. A trip may use several roads.

Return a list of circles that includes each town exactly once. Two towns belong to the same circle if and only if each can reach the other. A town with no roads forms its own circle.

List the town IDs in each circle in increasing order. Order the circles by their smallest ID, also increasing.

Raise `ValueError` if `towns < 1` or any road fails to contain exactly two integer IDs in range. Leave `roads` unchanged.

In JavaScript, throw `Error` for `ValueError`.

## Examples

```python
strong_circles(4, [[0, 1], [1, 2], [2, 0], [1, 3]]) == [[0, 1, 2], [3]]
strong_circles(1, []) == [[0]]
```

Towns 0, 1, and 2 reach one another. Town 3 does not reach them.

## Constraints

- Up to a few thousand towns and roads.
- Use two passes over the roads and O(towns + roads) time.

## In the interview

If a new one-way road connects two different circles, can it change the membership of a third circle? Give an example or justify why it cannot.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 57
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
