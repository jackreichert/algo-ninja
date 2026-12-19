from __future__ import annotations


class _Node:
    def __init__(self) -> None:
        self.children: dict[str, _Node] = {}
        self.end = False


class PrefixTree:
    def __init__(self) -> None:
        self._root = _Node()

    def insert(self, word: str) -> None:
        node = self._root
        for char in word:
            node = node.children.setdefault(char, _Node())
        node.end = True

    def contains(self, word: str) -> bool:
        node = self._walk(word)
        return node is not None and node.end

    def starts_with(self, prefix: str) -> bool:
        return self._walk(prefix) is not None

    def _walk(self, text: str) -> _Node | None:
        node = self._root
        for char in text:
            node = node.children.get(char)
            if node is None:
                return None
        return node
