# Union find

Build a disjoint-set structure that merges groups of items, checks membership and reports how many groups remain.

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

Start with `size` items numbered from `0` through `size - 1`, each in its own group. A size of zero is valid. Raise `ValueError` for a negative size.

- `find(item)` returns a representative item from the group. Two items have the same representative exactly when they share a group.
- `union(left, right)` merges the two groups. If the items already share a group, the group count stays the same.
- `connected(left, right)` returns true exactly when the two items share a group.
- `count()` returns the current number of groups.

Raise `ValueError` if any item passed to `find`, `union` or `connected` is outside the valid range.

In JavaScript, throw `Error` for `ValueError`.

## Examples

Five items. The count is 5. `connected(0, 1)` is false. Union 0 with 1, then 1 with 2. `connected(0, 2)` is true, and the count is 3. Union 3 with 4. The count is 2.

## Constraints

- Implement union by rank and path compression. The tests look for `parent` in both `solution.py` and `solution.js`.
- Aim for nearly O(1) amortized time per `find` and `union`.

## In the interview

Suppose the caller needs to undo the last union. Which earlier answers must be restored? How would supporting undo change your time and space costs?

```bash
uv run dojo test 58
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
