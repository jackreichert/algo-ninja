# Walkthrough: Covering window

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

The shortest leftmost slice whose counts cover the requirement. Copies matter. An empty requirement yields an empty slice.

### Gotchas

- Treating the requirement as a set. Two `a`s in the need are not covered by one `a`.
- Updating the answer when the new window is the same length. That throws away the leftmost slice.
- Shrinking the left end only once. It can move several steps while the window still covers.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Check every slice and keep the shortest that covers. That is correct and quadratic.

### Insight

The right end only grows. Each time the window first covers, walk the left end forward until it would uncover. That slice is the shortest window ending at this right index. Keep it only when it is strictly shorter than the best so far.

### Walk

`"xxayybya"` needing `"ab"`. The window first covers at the `b` in `xxayyb`. Drop the leading `x`s and it still covers as `ayyb`. Dropping `a` would uncover, so stop. Continue. A later window `bya` is shorter, so it replaces the best.

### Cost

- Time: O(n). Each index enters and leaves the window once.
- Memory: O(1) relative to the alphabet of the requirement.

## 3. The code

Write this version on the sheet.

### Best solution

```python
def covering_window(label: str, need: str) -> str:
    if need == "":
        return ""
    required: dict[str, int] = {}
    for char in need:
        required[char] = required.get(char, 0) + 1
    have: dict[str, int] = {}
    formed = 0
    best: str | None = None
    left = 0
    for right, char in enumerate(label):
        if char in required:
            have[char] = have.get(char, 0) + 1
            if have[char] == required[char]:
                formed += 1
        while formed == len(required) and left <= right:
            window = label[left : right + 1]
            # Keep the first window of this length. A later one of equal length is not leftmost.
            if best is None or len(window) < len(best):
                best = window
            drop = label[left]
            if drop in required:
                if have[drop] == required[drop]:
                    formed -= 1
                have[drop] -= 1
            left += 1
    return "" if best is None else best
```

This is the same code as `reference.py`.

## Follow-ups

- Return the start index and the length instead of the slice.
- The requirement is a set. A count of 1 per character replaces the multiset.

## Close the interview

"I grow the right end until the counts cover, then I shrink the left end while they still cover. I keep a window only when it is strictly shorter."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
