# Walkthrough: Alien order

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the smallest ordinary string that respects the alien precedences. A cycle or a prefix violation is `""`.

### Gotchas

- Sorting the distinct letters with no edges returns `xz` for `z` then `x`. The word order is an edge.
- Missing the prefix check accepts `abc` before `ab`, which cannot happen in a sorted dictionary.

## 2. The solutions

### Slow version

Try every permutation of the distinct letters and keep the smallest one that respects every edge. Factorial in the alphabet.

### Insight

Build a letter graph from the first difference of each neighboring pair. If a longer word starts with the next word, fail. Kahn's walk takes a ready letter, and a heap makes the smallest ready letter come out first. If a letter remains with an incoming edge, there was a cycle.

### Walk `wrt`, `wrf`, `er`, `ett`, `rftt`

- Edges: `t -> f`, `w -> e`, `r -> t`, `e -> r`.
- `w` is the only letter with nothing before it. Then `e`, `r`, `t`, `f`.
- The string is `wertf`.

### Cost

Linear in the total number of characters, plus a heap over the alphabet.

## 3. The code

```python
import heapq

def alien_order(words: list[str]) -> str:
    graph: dict[str, set[str]] = {}
    indeg: dict[str, int] = {}
    for word in words:
        for char in word:
            indeg.setdefault(char, 0)
            graph.setdefault(char, set())
    for prev, nxt in zip(words, words[1:]):
        if len(prev) > len(nxt) and prev.startswith(nxt):
            return ""
        for left, right in zip(prev, nxt):
            if left != right:
                if right not in graph[left]:
                    graph[left].add(right)
                    indeg[right] += 1
                break
    ready = [char for char, degree in indeg.items() if degree == 0]
    heapq.heapify(ready)
    order: list[str] = []
    while ready:
        char = heapq.heappop(ready)
        order.append(char)
        for nxt in graph[char]:
            indeg[nxt] -= 1
            if indeg[nxt] == 0:
                heapq.heappush(ready, nxt)
    if len(order) != len(indeg):
        return ""
    return "".join(order)
```

## Follow-ups

What do you return for one word whose letters are not already in ordinary order?

How do you report every valid order instead of only the smallest?
