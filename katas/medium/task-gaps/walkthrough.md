# Walkthrough: Task gaps

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the shortest schedule, idles included, with `gap` other slots between repeats of one letter.

### Gotchas

- Returning the task count drops the idle slots the busiest letter still needs.
- Forgetting the tie count in the last frame undercounts when several letters are equally busy.

## 2. The solutions

### Slow version

Place the busiest remaining letter into the next legal slot, inserting idles when every letter is cooling down. That builds the schedule and returns its length.

### Insight

`hot` copies need `hot - 1` separators of `gap` slots, plus the copies themselves, which is `(hot - 1) * (gap + 1)`. Every other letter that also appears `hot` times takes one seat in the final partial frame, so add `ties`. If the other letters already fill every idle, the length is just `len(tasks)`. Take the max.

### Walk `["A", "A", "A", "B", "B", "B"]`, gap `2`

- `hot` is 3 and two letters tie.
- The frame length is `2 * 3 + 2 = 8`.
- One concrete schedule is `A B idle A B idle A B`.

### Cost

One count of the letters, then a constant formula.

## 3. The code

```python
from collections import Counter


def task_gaps(tasks: list[str], gap: int) -> int:
    # The busiest letters set the frame. Extra tasks only fill idle slots.
    if not tasks:
        return 0
    counts = Counter(tasks)
    hottest = max(counts.values())
    ties = sum(1 for value in counts.values() if value == hottest)
    return max(len(tasks), (hottest - 1) * (gap + 1) + ties)
```

## Follow-ups

What does `task_gaps(["A", "A"], 2)` return?

What does `task_gaps(["A"], 5)` return?
