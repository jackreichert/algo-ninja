# Walkthrough: Straight hand

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: whether every card can sit in some consecutive group of exactly `width` cards.

### Gotchas

- Ignoring duplicates treats two 2s as one value, so a group that needs both copies looks finished too early.
- Starting groups at an arbitrary value strands a smaller card. The smallest remaining value is forced.

## 2. The solutions

### Slow version

Search which group each card joins. The counts and the forced smallest start remove that search.

### Insight

Count the cards. Walk the values from small to large. If a value still has `need` cards, the next `width - 1` values must have at least that many. Subtract. A shortage is a no. An empty walk is a yes.

### Walk the true sample

- Two 1s demand two 2s and two 3s. Those exist.
- One 2 remains and demands one 3 and one 4.
- One 6 remains and demands one 7 and one 8.
- Nothing is left over.

### Cost

Counting is linear. Walking the sorted distinct values is `n log n` because of the sort.

## 3. The code

```python
def straight_hand(hand: list[int], width: int) -> bool:
    if len(hand) % width != 0:
        return False
    counts: dict[int, int] = {}
    for card in hand:
        counts[card] = counts.get(card, 0) + 1
    for start in sorted(counts):
        need = counts[start]
        if need == 0:
            continue
        for offset in range(width):
            card = start + offset
            have = counts.get(card, 0)
            if have < need:
                return False
            counts[card] = have - need
    return True
```

## Follow-ups

What changes if a group may be any run of length at least `width`, instead of exactly `width`?

How would you return one legal dealing, not only true or false?
