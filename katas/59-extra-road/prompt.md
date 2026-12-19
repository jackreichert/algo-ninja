# Extra road

Towns are numbered `0` through `towns - 1`. Roads run both ways. The list is a connected web plus one road too many. Return that extra road.

## Contract

```python
def extra_road(towns: int, roads: list[list[int]]) -> list[int]:
```

```javascript
export function extraRoad(towns, roads) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

There are `towns` roads. A tree on that many towns would have one fewer. Exactly one road closes a loop when you add the roads in the given order.

Return the two town ids in the same order as that road. Return a new list.

Raise `ValueError` when `towns < 1`, a road is not a pair of integer town ids in range, the road count is not `towns`, more than one road closes a loop, or the towns do not form one web.

Do not change `roads`.

## Examples

Four towns and `[[0, 1], [1, 2], [2, 0], [2, 3]]`. The extra road is `[2, 0]`.

`[[0, 1], [1, 2], [0, 2], [2, 3]]` returns `[0, 2]`. The extra road is not always the last one.

Two towns and `[[0, 1], [0, 1]]` returns `[0, 1]`.

## Constraints

- Up to a few thousand towns.
- Use union-find. Kata 58 builds that structure. A small one written here is fine.

## In the interview

Now return every road in the loop. Which information about the original roads is missing from a connectivity check? How would you recover the path between the endpoints?

```bash
uv run dojo test 59
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
