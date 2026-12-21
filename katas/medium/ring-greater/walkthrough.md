# Walkthrough: Ring greater

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

Two mistakes show up immediately.

Returning the index, or the number of steps, answers Warmer span's question. This kata returns the greater value, or None.

Treating the list as linear leaves [5, 4, 3] as [None, None, None]. The scan wraps once. 4 and 3 both meet 5. Equal values are not greater, so [2, 2] is [None, None]. The largest value stays None even though the scan wraps past smaller values.

## 2. The solutions

A direct scan from each slot walks at most one full lap. That is correct and costs O(n^2).

The faster move keeps a stack of indexes that are still waiting, stored so their values decrease toward the top. Walk every index twice. When the current value is strictly greater than the value at the top index, that waiter is done: record the current value and pop. Push an index only on the first visit, so the second lap only resolves waiters and does not start new ones.

On [5, 4, 3] the first pass stacks 5, then 4, then 3. The wrap offers 5 again. 5 beats 3 and then 4, so both receive 5. It does not beat itself. The second offers of 4 and 3 settle nothing. The result is [None, 5, 5].

Each index is pushed once and popped once, so the walk is O(n) time and the stack is O(n) extra space.

## 3. The code

```python
def ring_greater(values: list[int]) -> list[int | None]:
    size = len(values)
    answer: list[int | None] = [None] * size
    waiting: list[int] = []
    for step in range(size * 2):
        index = step % size
        current = values[index]
        while waiting and values[waiting[-1]] < current:
            answer[waiting.pop()] = current
        if step < size:
            waiting.append(index)
    return answer
```

## Follow-ups

What changes if the dial may contain equal values and you should return the next greater-or-equal value?

How would you return the distance to that value, the way Warmer span does, while still wrapping once?
