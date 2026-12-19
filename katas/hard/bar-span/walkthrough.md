# Walkthrough: Bar span

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

The largest rectangle that sits on the baseline under the skyline. Equal neighboring heights may form one rectangle. Negative heights are rejected.

### Gotchas

- Popping equal heights. They can share a rectangle, so they stay until a strictly shorter bar arrives.
- Width off by one. The open left bound is the index still on the stack, not the popped index.
- Forgetting to flush the stack after the last bar. A sentinel height of 0 does that.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

For each pair of endpoints, the area is the width times the minimum height inside. That is correct and quadratic, or cubic if the minimum is scanned.

### Insight

Keep indexes of bars in increasing height. A new shorter bar is the right bound of every taller bar still on the stack. Pop those, and the width of each is the gap between the new right bound and the bar now under it.

### Walk

`[1, 3, 2, 1]`. Push 1, push 3. The 2 is shorter than 3, so pop 3. Its left bound is the 1, and the width is 1, area 3. Push 2. The last 1 pops 2: width 2, area 4. It then pops the first 1 against the sentinel: width 4, area 4. The best is 4.

### Cost

- Time: O(n). Each index is pushed and popped once.
- Memory: O(n) for the stack.

## 3. The code

Write this version on the sheet.

### Best solution

```python
def bar_span(heights: list[int]) -> int:
    if any(height < 0 for height in heights):
        raise ValueError("negative height")
    stack: list[int] = []
    best = 0
    for index, height in enumerate(list(heights) + [0]):
        while stack and heights[stack[-1]] > height:
            # Pop on a strictly shorter bar. Equal heights stay, so they join one wider span.
            top = stack.pop()
            left = stack[-1] if stack else -1
            best = max(best, heights[top] * (index - left - 1))
        stack.append(index)
    return best
```

This is the same code as `reference.py`.

## Follow-ups

- The rectangle may float. It need not sit on the baseline. The bound is no longer the nearest shorter bar.
- Return the left and right indexes of one best span, not only the area.

## Close the interview

"I keep a stack of increasing heights. A shorter bar closes every taller bar above it, and the width is the gap down to the new top of the stack."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
