# Walkthrough: Queue rebuild

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the unique queue matching every `[height, in_front]` pair.

### Gotchas

- Inserting in the given order treats `in_front` as a raw index before the taller people exist.
- Sorting equal heights by the larger `in_front` first inserts the later person into a queue that does not yet contain the earlier equal.

## 2. The solutions

### Slow version

Try every order of the people and test each `in_front` count. That is factorial.

### Insight

Sort by descending height, and for the same height by ascending `in_front`. Insert into a list at index `in_front`. Everyone already seated is taller or tied, and everyone not seated is shorter, so the index matches the definition.

### Walk the sample's height-5 people

- Before either `5`, the queue holds the `7`s and the `6`.
- `[5, 0]` inserts at index 0.
- `[5, 2]` inserts at index 2, between `[7, 0]` and `[6, 1]`.

### Cost

Sorting plus an insertion per person. The tests stay small enough for the shifts.

## 3. The code

```python
def queue_rebuild(people: list[list[int]]) -> list[list[int]]:
    # Taller people are already seated, so in_front is the insert index.
    ordered = sorted((person[:] for person in people), key=lambda person: (-person[0], person[1]))
    queue = []
    for person in ordered:
        queue.insert(person[1], person)
    return queue
```

## Follow-ups

What does `queue_rebuild([[5, 1], [5, 0]])` return?

What would change if `in_front` counted only strictly taller people?
