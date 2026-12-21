# Extra road

Roads open in the order listed. Return the road that first closes a cycle. Keep checking the roads that open after it.

## What you are given

Towns are numbered `0` through `towns - 1`. A road `[a, b]` runs both ways. The same pair of towns may appear again. A road may list a town twice, `[a, a]`.

Towns start separated. Each town is in a group by itself. Opening a road joins the groups of its two ends, unless those ends are already in one group.

A road closes a cycle when its ends are already in the same group. A repeated road does that, because the first copy already joined the towns. A road from a town to itself does that, because a town is already in a group with itself. The cycle is about the groups, not about the road being last in the list.

Use a parent for each town. Follow parents to a representative, the same way a union-find structure does. Two towns share a group when they have the same representative. The tests look for the name `parent` in `solution.py` and in `solution.js`.

The road you return is the first one in the list that closes a cycle. It is not the last road, unless the last road happens to be the first one that closes a cycle. Return a new list of the two town numbers, in the same order as that road. Do not return the row object from the input.

There must be exactly one such road, and after every road has opened every town must be in that one group. The number of roads is the number of towns. That is part of the input check, not a hint you may ignore.

## Contract

```python
def extra_road(towns: int, roads: list[list[int]]) -> list[int]:
```

```javascript
export function extraRoad(towns, roads) {}
```

Return a new list `[a, b]` for the first road that closes a cycle.

Leave `roads` unchanged.

Raise `ValueError` when any of these is true, including when the bad fact shows up after a cycle has already closed:

- `towns < 1`, or the number of roads is not `towns`.
- A road does not contain exactly two integers, a number is not an integer, or an id is outside `0` through `towns - 1`.
- A second road would also close a cycle.
- After all the roads open, some town is still outside the one connected group.

A numeric string is not an integer. `"0"` is not town `0`. Do not convert it. In JavaScript, `==` would treat `"0"` as `0`. Do not use that coercion.

In JavaScript, throw `Error` for `ValueError`.

## Examples

```python
extra_road(4, [[0, 1], [1, 2], [2, 0], [2, 3]]) == [2, 0]
```

Four towns, roads `[[0, 1], [1, 2], [2, 0], [2, 3]]`.

`[0, 1]` joins 0 and 1. `[1, 2]` joins 2 to that group. `[2, 0]` finds 2 and 0 already joined, so it closes the cycle `0—1—2—0`. `[2, 3]` then joins 3. One cycle, and all four towns are connected. The result is `[2, 0]`, a new list. It is not the row sitting in the input, even though that row is also `[2, 0]`. The input is unchanged. The extra road is not `[2, 3]`.

`[[0, 1], [1, 2], [0, 2], [2, 3]]` returns `[0, 2]`. The closing road is the third road, not the last.

Two towns, `[[0, 1], [0, 1]]`. The second road closes the cycle. The result is `[0, 1]`.

One town, `[[0, 0]]`. The road from 0 to itself closes a cycle. The result is `[0, 0]`. The single town is connected.

These raise:

- `towns` is 0.
- Three towns and only two roads, `[[0, 1], [1, 2]]`. The count has to equal the number of towns.
- Two towns and `[[0, 2], [0, 1]]`. Town 2 is out of range.
- Two towns and `[[0], [0, 1]]`. The first road does not have two ends.
- One town and `[[0, "0"]]`. `"0"` is a string.
- Three towns and `[[0, 1], [1, 0], [2, 3]]`. `[1, 0]` already closed a cycle, and `[2, 3]` names town 3, which does not exist. Raise. Do not return `[1, 0]` and skip the bad road.
- Four towns and `[[0, 1], [1, 0], [2, 3], [3, 2]]`. `[1, 0]` closes a cycle, and `[3, 2]` closes another. Two cycles raise, even though each pair of towns got connected to its partner.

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
