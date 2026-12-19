# Union find

Build a disjoint-set structure. Items start in their own groups. Union merges two groups. Find names the group.

## Contract

```python
class UnionFind:
    def __init__(self, size: int) -> None: ...
    def find(self, item: int) -> int: ...
    def union(self, left: int, right: int) -> None: ...
    def connected(self, left: int, right: int) -> bool: ...
    def count(self) -> int: ...
```

```javascript
export class UnionFind {
  constructor(size) {}
  find(item) {}
  union(left, right) {}
  connected(left, right) {}
  count() {}
}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

`size` is the number of items. The items are `0` through `size - 1`. A negative size raises `ValueError`. Each item starts in a group by itself. `count` is the number of groups.

`find` returns one representative for the item's group. Two items in the same group return the same representative. `union` merges the groups that hold the two items. Merging items that already share a group leaves the count unchanged. `connected` is true when both items are in the same group.

`find`, `union`, and `connected` raise `ValueError` when an item is outside `0 .. size - 1`.

Use a parent link for each item. Compress the path on find. Attach the shorter tree under the taller one.

## Examples

Five items. The count is 5. `connected(0, 1)` is false. Union 0 with 1, then 1 with 2. `connected(0, 2)` is true, and the count is 3. Union 3 with 4. The count is 2.

## Constraints

- Aim for nearly O(1) per `find` and `union` after path compression and union by rank.
- `0 <= item < size` for every item you look up.

## In the interview

A caller wants to undo the last union. Which writes would you need to reverse? How does shortening paths during a lookup affect the cost of supporting undo?

```bash
uv run dojo test 58
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
