# Walkthrough: Live tally

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

The channel has two modes and starts idle. Some words change the mode. A tick while live adds 1 and leaves the mode alone. An illegal word rejects the whole log. Return the tally.

### Gotchas

- A tick while idle is not a tally of zero. It rejects the log.
- Ending live is legal. `arm`, `tick` returns 1.
- `arm` while live rejects, even after a legal tick.
- An empty log returns 0. The channel never became live, and nothing was illegal.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Two branches, one per mode, and inside each branch a branch per word. The tick case is easy to write as "add one and go idle," which drops every later tick in that stretch.

### Insight

Keep the mode and the tally in two variables. The table answers the pair `(mode, event)` with two results: the next mode, and how much to add. Arm and drop add 0. Tick while live adds 1 and stays live. A missing pair rejects.

### Walk `arm`, `tick`, `tick`, `drop`

- Start idle, tally 0.
- `(idle, arm)` enters live and adds 0.
- `(live, tick)` stays live and adds 1. Tally is 1.
- The next tick does that again. Tally is 2.
- `(live, drop)` enters idle and adds 0.
- Return 2.

`tick` as the first event looks up `(idle, tick)`. That pair is missing. Return `None`.

### Cost

- Time: O(n).
- Memory: O(1) besides the input. The table has three rows.

## 3. The code

Write this version on the sheet.

### Best solution

```python
def live_tally(events: list[str]) -> int | None:
    # Tick stays live. Sending it back to idle would drop the rest of the stretch.
    moves = {
        ("idle", "arm"): ("live", 0),
        ("live", "drop"): ("idle", 0),
        ("live", "tick"): ("live", 1),
    }
    mode = "idle"
    total = 0
    for event in events:
        step = moves.get((mode, event))
        if step is None:
            return None
        mode, added = step
        total += added
    return total
```

This is the same code as `reference.py`.

## Follow-ups

- A tick while idle adds nothing and is legal. The scan stays. That pair becomes a row: stay idle, add 0.
- A tick carries an amount instead of always meaning 1. The row still says how the mode changes. The amount comes from the event.
- Two channels in one log. Each channel has its own mode and its own tally. The event has to name which channel it belongs to.

## Close the interview

"I keep a mode and a tally. Each event looks up that pair. The row names the next mode and how much to add. Tick adds one and stays live. A missing pair rejects."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
