# Walkthrough: Warmer span

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

For each day, the number of days until a strictly warmer day. Use 0 when that day never comes.

### Gotchas

- Stacking temperatures instead of indexes. You need the distance, so you need the index.
- Using `<=` and treating an equal day as warmer.
- Popping only once. One warm day can resolve several cooler days.
- Computing the next greater element to the left. The wait looks forward.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

For each day, scan forward until you find a warmer temperature. That is O(n²). Correct, and too slow at `100_000` days.

### Insight

A day that is waiting only cares about the next warmer day. While you scan left to right, keep a stack of indexes that have not yet seen a warmer day.

Keep that stack decreasing by temperature. The top is the most recent day that is still waiting, and it is the coolest of the unresolved days.

When today's temperature is warmer than the top, that day has found its answer: `today - that index`. Pop it. Keep popping while today is still warmer than the new top. Then push today.

Equal temperatures stay on the stack. Equal is not warmer. A later warmer day can resolve every equal day still waiting. `[-2, -2, -1]` waits `[2, 1, 0]`.

Days left on the stack at the end never found a warmer day. They already hold 0.

### Walk `[73, 74, 75, 71, 69, 72, 76, 73]`

- 73 waits.
- 74 resolves 73 with a wait of 1. 74 waits.
- 75 resolves 74 with a wait of 1. 75 waits.
- 71 and 69 are cooler, so they wait on top of 75.
- 72 resolves 69 (wait 1) and 71 (wait 2). 72 is still cooler than 75, so 75 keeps waiting.
- 76 resolves 72 (wait 1) and 75 (wait 4).
- The last 73 never gets a warmer day.

Result: `[1, 1, 4, 2, 1, 1, 0, 0]`.

### Cost

- Time: O(n). Each index is pushed once and popped at most once.
- Memory: O(n) for the stack and the answer.

## 3. The code

Write this version on the sheet.

### Best solution

```python
def warmer_span(temps: list[int]) -> list[int]:
    answer = [0] * len(temps)
    waiting: list[int] = []
    for index, temp in enumerate(temps):
        # An equal temperature is not warmer.
        while waiting and temps[waiting[-1]] < temp:
            previous = waiting.pop()
            answer[previous] = index - previous
        waiting.append(index)
    return answer
```

This is the same code as `reference.py`.

## Follow-ups

- Previous greater element: scan from the other side, or flip the comparison.
- Next greater element as a value, not a distance. Store the temperature instead of `index - previous`.
- Daily stock span. That is "how many days to the left, including today, were at or below today's price." Same decreasing stack, opposite direction.

## Close the interview

"I keep a stack of days that are still waiting, coolest on top. When a warmer day arrives, it answers every cooler day on top, and I record the distance. Each day is pushed and popped at most once, so the scan is linear."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
