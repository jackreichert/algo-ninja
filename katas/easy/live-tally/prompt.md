# Live tally

A radio channel is either idle or live. Count the ticks that arrive while it is live.

## Contract

```python
def live_tally(events: list[str]) -> int | None:
```

```javascript
export function liveTally(events) {}
```

The channel starts idle, and the tally starts at 0. Each event is one word.

- `arm` moves idle to live. The tally stays the same.
- `drop` moves live to idle. The tally stays the same.
- `tick` while live adds 1. The channel stays live.

Return the tally after the last event. Ending live is allowed.

Return `None` when an event is any other word, when `arm` arrives while live, when `drop` arrives while idle, or when `tick` arrives while idle.

An empty log returns `0`. Leave `events` unchanged.

In JavaScript, use `null` for `None`.

## Examples

```python
live_tally([]) == 0
live_tally(["arm", "tick", "tick", "drop"]) == 2
live_tally(["arm", "tick"]) == 1
live_tally(["tick"]) is None
live_tally(["drop"]) is None
live_tally(["arm", "arm"]) is None
live_tally(["arm", "drop", "tick"]) is None
live_tally(["arm", "tick", "drop", "arm", "tick", "tick"]) == 3
```

The last log has two live stretches. The ticks are 1, then 2, so the tally is 3. The channel ends live, and that is a legal tally.

## Constraints

- `0 <= len(events) <= 100_000`
- Aim for one pass and a fixed amount of extra memory.

## In the interview

The producer changes the rule so a tick while idle adds nothing and is not an error. What stays the same in the scan, and what one row changes?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test live-tally
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
