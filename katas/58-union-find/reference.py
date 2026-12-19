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
