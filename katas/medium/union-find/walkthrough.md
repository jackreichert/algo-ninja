# Walkthrough: Union find

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

A way to merge groups and ask whether two items share a group. The items are integers in a fixed range. The count is the number of groups, not the number of items.

### Gotchas

- Merging the original indexes when one of them is not the root. Union the representatives, or a later find splits the group.
- Subtracting from the count when the two items were already connected.
- Updating rank on every link. Rank grows only when the two ranks were equal.
- Compressing the path before you know the root. Walk to the root first, then point the chain at it.
- Using `count` as the number of items. The item count is fixed. `count` is the number of groups.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Keep a list of member sets. Union scans for the two sets and concatenates them. Find scans for the set that holds the item. Both are O(n).

### Insight

Store a parent for each item. A root is an item whose parent is itself. `find` walks parents to the root. That root is the representative the tests compare.

Path compression points every walked item at the root after you have found it. The next find on those items is one hop.

Union merges roots, not the original items. If the roots match, the count stays. If they differ, hang the shorter tree from the taller one. Rank is an upper bound on height, not a node count. Add one to the rank only when the two ranks were equal and you picked one root to remain. Then subtract one from the count.

### Walk five items

Parents start as `[0, 1, 2, 3, 4]`. The count is 5.

- Union 0 and 1. The ranks match, so 1's parent becomes 0 and the rank of 0 becomes 1. The count is 4.
- Union 1 and 2. Find 1 walks to 0. Find 2 is 2. Rank 1 is taller, so 2's parent becomes 0. The count is 3. `connected(0, 2)` is true because both finds return 0.
- Union 3 and 4. 4's parent becomes 3. The count is 2. The groups are `{0, 1, 2}` and `{3, 4}`.

A later union of 0 and 3 merges those two groups and the count becomes 1. Union of two items already in that group does not change the count.

### Cost

- Time: nearly O(1) per `find` and `union` with path compression and union by rank. A plain parent walk without either rule can be O(n).
- Memory: O(n) for the parent links and the ranks.

## 3. The code

Write this version on the sheet.

### Best solution

```python
class UnionFind:
    def __init__(self, size: int) -> None:
        if size < 0:
            raise ValueError("size")
        self._parent = list(range(size))
        self._rank = [0] * size
        self._count = size

    def find(self, item: int) -> int:
        self._check(item)
        root = item
        while self._parent[root] != root:
            root = self._parent[root]
        while item != root:
            nxt = self._parent[item]
            self._parent[item] = root
            item = nxt
        return root

    def union(self, left: int, right: int) -> None:
        left_root = self.find(left)
        right_root = self.find(right)
        if left_root == right_root:
            return
        if self._rank[left_root] < self._rank[right_root]:
            left_root, right_root = right_root, left_root
        self._parent[right_root] = left_root
        if self._rank[left_root] == self._rank[right_root]:
            self._rank[left_root] += 1
        self._count -= 1

    def connected(self, left: int, right: int) -> bool:
        return self.find(left) == self.find(right)

    def count(self) -> int:
        return self._count

    def _check(self, item: int) -> None:
        if item < 0 or item >= len(self._parent):
            raise ValueError("item")
```

This is the same code as `reference.py`.

## Follow-ups

- Detect a cycle in an undirected graph while you add edges. When does `union` tell you the edge closes a cycle?
- Path compression points at the root. What does halving the path, pointing each node at its grandparent, buy you instead?
- The items are not `0 .. n - 1`. How do you number them before this class can store the parents?

## Close the interview

"Each item has a parent. Find walks to the root and points the path at that root. Union links the two roots, shorter under taller, and the group count drops only when the roots differed."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
