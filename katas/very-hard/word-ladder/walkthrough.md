# Walkthrough: Word ladder

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the number of words in the shortest one-letter chain, including both ends.

### Gotchas

- Returning the number of changes, not the number of words, turns the sample 5 into 4.
- Accepting a word that is not in the dictionary builds a chain the contract forbids. `end` itself must be in `words`.

## 2. The solutions

### Slow version

Depth-first search every change and keep the minimum completed length. It revisits the same word on many paths.

### Insight

The graph is unweighted. Breadth-first search is the shortest path. Generate neighbors by substituting one letter, and refuse a word the set of allowed words does not contain. The first time the neighbor is `end`, return one more than the current length.

### Walk `hit` to `cog`

- Distance 1 is `hit`.
- Distance 2 includes `hot`.
- Distance 3 includes `dot` and `lot`.
- Distance 4 includes `dog` and `log`.
- Distance 5 reaches `cog`. The answer is 5.

### Cost

Each word is expanded once. Each expansion tries a letter in each position. Extra memory is the dictionary and the queue.

## 3. The code

```python
def word_ladder(begin: str, end: str, words: list[str]) -> int:
    bank = set(words)
    if end not in bank:
        return 0
    if begin == end:
        return 1
    letters = "abcdefghijklmnopqrstuvwxyz"
    seen = {begin}
    queue = [(begin, 1)]
    head = 0
    while head < len(queue):
        word, dist = queue[head]
        head += 1
        chars = list(word)
        for index in range(len(chars)):
            saved = chars[index]
            for letter in letters:
                if letter == saved:
                    continue
                chars[index] = letter
                nxt = "".join(chars)
                if nxt not in bank or nxt in seen:
                    continue
                if nxt == end:
                    return dist + 1
                seen.add(nxt)
                queue.append((nxt, dist + 1))
            chars[index] = saved
    return 0
```

## Follow-ups

How would you return one shortest chain, not only its length?

What changes if a step may also insert or delete one letter, so the words no longer share a length?
