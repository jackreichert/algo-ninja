class WildPrefix:
    def __init__(self) -> None:
        self._root: dict = {}

    def insert(self, word: str) -> None:
        node = self._root
        for char in word:
            node = node.setdefault(char, {})
        node[None] = True

    def search(self, pattern: str) -> bool:
        def walk(node: dict, place: int) -> bool:
            if place == len(pattern):
                return None in node
            char = pattern[place]
            if char == ".":
                return any(
                    key is not None and walk(child, place + 1)
                    for key, child in node.items()
                )
            child = node.get(char)
            return child is not None and walk(child, place + 1)

        return walk(self._root, 0)
