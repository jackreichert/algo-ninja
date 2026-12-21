# Walkthrough: Wild prefix

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: exact-length match, where a dot stands for one character.

### Gotchas

- Treating `b.` as a prefix of `bad` returns true. The pattern is shorter than the word, so it is false.
- Letting a dot match several characters makes `b.` look like `bad`. A dot is one step.

## 2. The solutions

### Slow version

Keep a list of words and test each pattern against each word, with a dot matching any one character. That is correct and repeats shared prefixes.

### Insight

Insert by walking or creating a child per character and marking the terminal node. Search is a walk. A concrete character has one child. A dot tries each letter child. The walk succeeds only if a word mark sits at the end of the pattern.

### Walk `bad` and `dad`

- `pad` dies on `p`, which was never inserted.
- `bad` follows `b-a-d` and sees the word mark.
- `.ad` branches to `b` and to `d`. Both continue through `ad`.
- `b.` matches only two characters. The node after `b` and one more letter is not terminal.
- `...` matches both three-letter words.

### Cost

Insert is proportional to the word. Search is proportional to the pattern, times the branching at each dot.

## 3. The code

```python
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
```

## Follow-ups

What should `search("")` return before any empty word is inserted?

How would you add a mark that means a prefix, not a whole word?
