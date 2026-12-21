# Strong circles

Group towns by whether they can reach one another on one-way roads.

## What you are given

Towns are numbered `0` through `towns - 1`. A road `[a, b]` goes from `a` to `b` only. It does not go back from `b` to `a`. A trip may follow several roads.

Town `x` reaches town `y` when a trip starts at `x` and ends at `y`. A town reaches itself even when it has no road.

Two towns are in the same circle when each can reach the other. One direction is not enough. If `0` can reach `1` and `1` cannot reach `0`, they are different circles. A town with no roads is a circle by itself.

The result lists every town once. Inside a circle, list the town numbers in increasing order. Then list the circles so their smallest numbers increase. That order is not the order of the roads, and it is not the order in which you first meet a town.

## Contract

```python
def strong_circles(towns: int, roads: list[list[int]]) -> list[list[int]]:
```

```javascript
export function strongCircles(towns, roads) {}
```

Return those circles.

Raise `ValueError` when `towns < 1`, or when any road is not exactly two integer town numbers in range. A number past `towns - 1` is out of range. Leave `roads` unchanged.

In JavaScript, throw `Error` for `ValueError`.

## Examples

```python
strong_circles(4, [[0, 1], [1, 2], [2, 0], [1, 3]]) == [[0, 1, 2], [3]]
strong_circles(3, [[2, 0], [0, 2]]) == [[0, 2], [1]]
strong_circles(2, []) == [[0], [1]]
strong_circles(1, []) == [[0]]
```

Towns 0, 1, and 2 reach one another: `0→1→2→0`, and the roads between them run both ways around that loop. Town 3 is reachable from 1, and no road leaves 3, so 3 cannot reach them. 3 is its own circle. The circle `[0, 1, 2]` comes first because its smallest town is 0. Inside it, the numbers increase. The circle is not `[2, 0, 1]` just because a road mentioned 2 first.

On three towns, the roads `[2, 0]` and `[0, 2]` let 0 and 2 reach each other. Town 1 has no road. The circles are `[0, 2]` and then `[1]`. `[0, 2]` comes before `[1]` because 0 is smaller than 1. The circle is `[0, 2]`, not `[2, 0]`, even though the first road starts at 2. After the call, `roads` is still `[[2, 0], [0, 2]]`.

Two towns and no roads are two circles, `[[0], [1]]`. They do not share a circle just because no wall of roads separates them. There is no trip from one to the other.

One town and no roads is `[[0]]`.

A single one-way road does not merge its ends. Towns 0, 1, and 2 with only `[0, 1]` are `[[0], [1], [2]]`. 0 reaches 1. 1 does not reach 0. 2 reaches nobody else.

`strong_circles(0, [])` raises. `strong_circles(2, [[0, 9]])` raises because 9 is not a town.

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
