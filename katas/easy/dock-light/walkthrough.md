# Walkthrough: Dock light

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

The light has three modes and starts red. Each word either moves it to the one legal next mode or rejects the log. Return the mode at the end, or `None`.

### Gotchas

- `clear` from red is not "already red." It is an illegal event.
- `arrive` from amber is illegal even though `arrive` is a real word.
- An empty log is red. It is not `None`.
- The number of modes stays three no matter how long the log is.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

A chain of branches for every word. It works for three moves. A fourth mode means opening that chain and finding every place that mentioned the old move.

### Insight

One variable holds the mode. A table holds the legal pairs. The key is the mode you are in and the word you just read. The value is the mode you enter. A missing pair rejects the log.

### Walk `arrive`, `clear`, `leave`

- Start red. `(red, arrive)` enters amber.
- `(amber, clear)` enters green.
- `(green, leave)` enters red.
- The log ends. Return red.

`arrive`, `arrive` takes the first move to amber. The second pair `(amber, arrive)` is missing. Return `None`.

### Cost

- Time: O(n) for a log of n events.
- Memory: O(1) besides the input. The table has three rows.

## 3. The code

Write this version on the sheet.

### Best solution

```python
def dock_light(events: list[str]) -> str | None:
    # A listed word is legal in only one mode. A missing pair rejects.
    moves = {
        ("red", "arrive"): "amber",
        ("amber", "clear"): "green",
        ("green", "leave"): "red",
    }
    mode = "red"
    for event in events:
        if (mode, event) not in moves:
            return None
        mode = moves[(mode, event)]
    return mode
```

This is the same code as `reference.py`.

## Follow-ups

- Add `hold` between amber and green. `clear` goes to hold. `release` goes from hold to green. The loop stays. The table gains rows.
- Return the index of the first illegal event.
- Bracket match, kata 14, is this scan once the memory no longer fits in one mode. The openers still waiting have no fixed bound, so that kata keeps a stack.

## Close the interview

"I keep one mode. Each event looks up the pair of that mode and the word. A missing pair rejects. A listed pair is the next mode."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
