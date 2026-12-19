# Walkthrough: Prefix tree

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

Insert words, test an exact word, and test whether any word has a given prefix.

### Gotchas

- Treating a successful walk as `contains`. A prefix is not a word until insert marked the end.
- Marking every node on the path as an end. Then every prefix would look like a stored word.
- Returning false for the empty prefix. The root is a valid place to stop.
- Using one child slot per alphabet when the caller may insert any character. A map of children matches this contract.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Keep a set of words. `contains` is one lookup. `starts_with` scans every word. Shared prefixes do not help.

### Insight

Each node is one character, with a map of children and a flag that says a word ends here. Insert walks or creates that path and sets the flag on the last node. A prefix exists when the walk stays on the tree. A word exists when that walk also lands on an end flag.

### Walk `apple`, then `app`

Insert `apple`. The path is `a-p-p-l-e`, and only `e` is marked as an end.

`contains("app")` can walk `a-p-p`, but that node is not an end, so the answer is false. `starts_with("app")` only needs the path, so it is true.

Insert `app`. The same `p` node is now also an end. `contains("app")` becomes true. `apple` stays a word because its own end flag is untouched.

The empty prefix walks zero characters and lands on the root, which exists, so `starts_with("")` is true. `contains("")` is true only after the root itself is marked as an end.

### Cost

- Time: O(length) for insert, contains, and starts_with.
- Memory: O(total characters inserted), less when words share a prefix.

## 3. The code

Write this version on the sheet.

### Best solution

```python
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
```

This is the same code as `reference.py`.

## Follow-ups

- Delete a word. Clear the end flag, and remove nodes that no other word still needs.
- List every word with a prefix. Walk to the prefix, then collect every end below it.
- A wildcard in the query. Branch on that character instead of taking one child.

## Close the interview

"I walk one node per character, creating children on insert. A word is an end flag. A prefix is any node I can reach. The empty prefix is the root."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
