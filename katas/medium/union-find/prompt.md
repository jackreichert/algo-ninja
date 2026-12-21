# Union find

Keep items in groups. Merge groups, ask whether two items share a group, and count the groups.

## What you are building

The items are the integers `0` through `size - 1`. Each item starts in a group by itself. A size of zero is no items and no groups.

Each item stores a parent, another item. Follow parents until an item is its own parent. That item is the representative of the group. Two items are in the same group exactly when they have the same representative.

`find` returns the representative. The tests ask whether two finds are equal. They do not ask for a particular item to be the representative. The larger id may be the representative. That is still correct.

Path compression: once `find` has walked from an item to its representative, point every item on that walk directly at the representative. A later find on those items takes one step. Compression does not change which items share a group.

Union by rank: every representative has a rank. A new item has rank 0. Rank is not the number of items in the group. When you merge two groups, the representative with the smaller rank becomes a child of the other representative. Its parent changes. The other representative stays the parent. If the ranks are equal, either representative may become the parent. Add 1 to that parent's rank. Compression does not change ranks.

Merging two items that already share a group does nothing to the count. Merging an item with itself does nothing to the count.

A call with an item outside `0` through `size - 1` raises and leaves the groups as they were. A failed call does not merge anything and does not change the count.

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

- `find(item)` returns the representative of `item`.
- `union(left, right)` merges the two groups. If they are already one group, the count stays the same.
- `connected(left, right)` is true exactly when the two items share a group.
- `count()` returns how many groups exist now.

Raise `ValueError` for a negative size. Raise `ValueError` when `find`, `union`, or `connected` is given an item outside the valid range.

In JavaScript, throw `Error` for `ValueError`.

The tests look for the name `parent` in `solution.py` and in `solution.js`. Store a parent for each item.

## Examples

Five items. `count()` is 5. `connected(0, 1)` is false. Each item is its own representative.

Union 0 with 1, then 1 with 2. `connected(0, 2)` is true. `find(0)` and `find(2)` are equal. `count()` is 3. Items 3 and 4 are still their own groups.

Union 3 with 4. `count()` is 2. `connected(0, 3)` is false.

Six items. Union 0 with 1, 2 with 3, then 1 with 2. `count()` is 3. `connected(0, 3)` is true. `connected(0, 4)` is false. Union 4 with 5. `count()` is 2. Union 3 with 4. `count()` is 1. `connected(0, 5)` is true, and `find(0)` equals `find(5)`. Union 0 with 5 again. `count()` stays 1.

`UnionFind(0).count()` is 0. `UnionFind(-1)` raises.

On three items, `find(-1)`, `find(3)`, `union(0, 3)`, and `connected(1, -1)` each raise. After those failures, `count()` is still 3 and `connected(0, 1)` is still false. `union(1, 1)` leaves the count at 3.

Four items. Union 0 with 1, 2 with 3, then 1 with 3. One more union of 3 with 0, and a union of 2 with 2, leave a single group. `connected(0, 2)` is true. `count()` is 1.

## Constraints

- Implement union by rank and path compression. The tests look for `parent` in both `solution.py` and `solution.js`.
- Aim for nearly O(1) amortized time per `find` and `union`.

## In the interview

Suppose the caller needs to undo the last union. Which earlier answers must be restored? How would supporting undo change your time and space costs?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 58
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
