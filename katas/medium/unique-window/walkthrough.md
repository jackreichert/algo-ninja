# Walkthrough: Unique window

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

The longest contiguous slice of a string whose characters are all different. Return the length.

### Gotchas

- Moving `start` backwards because of a stale index.
- Forgetting `previous >= start`, which is the whole fix.
- Treating uppercase and lowercase as the same character.
- Rebuilding a set from scratch on every step. That still works, and it is slower.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Check every slice `[i, j]`. A set can test uniqueness in O(n) per slice, so the whole scan is O(n³), or O(n²) if you grow each slice from its left edge and stop at the first repeat. Fine as a sketch. Too slow at `100_000` characters.

### Insight

Keep a window `[start, index]`. The window always holds unique characters. Move `index` one step at a time. When the new character already sits inside the window, jump `start` to just after that earlier copy.

Remember the last index of each character. An older copy that sits before `start` is already outside the window. Ignore it. This is the bug in `"dvdf"` and `"abba"`: if you always jump to `last[char] + 1`, a stale index can move `start` backwards, or a repeat behind the window can shrink a valid window.

`"tmmzuxt"` is the check. The second `t` must not jump back to the first `t` once the window has already moved past it. The best window is `mzuxt`, length 5.

### Walk `"abcabcbb"`

- `a b c` grows the window to length 3.
- The next `a` is inside the window. Start jumps to the `b` after the first `a`. Window is `bca`.
- Later repeats shrink or slide the window. Nothing beats length 3.

### Cost

- Time: O(n). Each index enters and leaves the window at most once.
- Memory: O(k) for the last-seen map. k is the number of distinct characters.

## 3. The code

Write this version on the sheet.

### Best solution

```python
def longest_unique_span(log: str) -> int:
    last: dict[str, int] = {}
    start = 0
    best = 0
    for index, char in enumerate(log):
        previous = last.get(char)
        # start is inside the window, so a repeat there moves the window past it.
        if previous is not None and previous >= start:
            start = previous + 1
        last[char] = index
        best = max(best, index - start + 1)
    return best
```

This is the same code as `reference.py`.

## Follow-ups

- Return the substring, not the length. Keep the start and end of the best window.
- At most `k` distinct characters, instead of all unique. Slide the same way, and shrink while the window holds more than `k` distinct characters.
- A fixed window of length `k` with no repeats. The window size stays constant. Only the contents slide.

## Close the interview

"I keep a window that is always unique. I store the last index of each character. When the new character is still inside the window, I jump the left edge to just after that copy. I ignore copies that are already outside."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
