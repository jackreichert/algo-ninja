# Friend groups

There are `people` people, numbered from 0. `bonds` are undirected pairs. Return how many connected groups there are.

People connected through others belong to the same group. Include people with no bond. This is not the size of the largest group.

## Contract

```python
def friend_groups(people: int, bonds: list[list[int]]) -> int:
```

```javascript
export function friendGroups(people, bonds) {}
```

## Examples

```python
friend_groups(5, [[0, 1], [1, 2], [3, 4]]) == 2
friend_groups(4, []) == 4
friend_groups(1, []) == 1
```

Five people and the bonds `0-1` and `1-2` plus `3-4` make two groups, not three. `0`, `1`, and `2` are one group because the bonds chain. Four people and no bonds are four groups.

## Constraints

- Leave the input data unchanged.
- People are `0` through `people - 1`. Bonds refer to those numbers.
- A bond is undirected. Repeated bonds do not create a new group.
- Count a person with no bond as a group of one.

## In the interview

How many bonds could you remove without changing any group membership?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 111
```
