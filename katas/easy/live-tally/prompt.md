# Live tally

A radio channel is either idle or live. Count the ticks that arrive while it is live.

## What the channel does

The channel starts idle. The tally is a count. It starts at 0. Each event is one word, matched exactly. `Arm` is not `arm`. `tock` is not `tick`. An unknown word is not a quiet tick.

```text
idle --arm--> live --drop--> idle
```

`tick` does not change the mode. While the channel is live, `tick` adds 1 and the channel stays live. While the channel is idle, `tick` is illegal.

`arm` is legal only from idle. A second `arm` while live is illegal. `drop` is legal only from live. `drop` while idle is illegal, including a second `drop` after the channel has already gone idle.

An illegal event rejects the whole log. Do not skip it. `tick` and then `arm` is `None`. The later `arm` does not repair the earlier `tick`.

## Contract

```python
def live_tally(events: list[str]) -> int | None:
```

```javascript
export function liveTally(events) {}
```

- `arm` moves idle to live. The tally stays the same.
- `drop` moves live to idle. The tally stays the same.
- `tick` while live adds 1. The channel stays live.

Return the tally after the last event. Ending live is allowed. `arm` with no tick returns `0`.

Ticks from separate live stretches add. `drop` does not reset the tally.

Return `None` when an event is any other word, when `arm` arrives while live, when `drop` arrives while idle, or when `tick` arrives while idle.

An empty log returns `0`. Leave `events` unchanged, including when the result is `None`.

In JavaScript, use `null` for `None`.

## Examples

```python
live_tally([]) == 0
live_tally(["arm"]) == 0
live_tally(["arm", "drop"]) == 0
live_tally(["arm", "tick", "tick", "drop"]) == 2
live_tally(["arm", "tick"]) == 1
live_tally(["tick"]) is None
live_tally(["drop"]) is None
live_tally(["arm", "arm"]) is None
live_tally(["arm", "drop", "tick"]) is None
live_tally(["arm", "tick", "drop", "drop"]) is None
live_tally(["tick", "arm"]) is None
live_tally(["arm", "tock"]) is None
live_tally(["Arm"]) is None
live_tally(["arm", "tick", "drop", "arm", "tick", "tick"]) == 3
live_tally(["arm", "drop", "arm", "drop"]) == 0
```

The log that ends in two ticks has two live stretches. The first stretch adds 1. The second adds 2. The tally is 3. The channel ends live, and that is a legal tally. The log of two arms and two drops adds no ticks. Each `drop` happens while live, and each later `arm` happens while idle.

## Constraints

- `0 <= len(events) <= 100_000`
- Aim for one pass and a fixed amount of extra memory.

## In the interview

The producer changes the rule so a tick while idle adds nothing and is not an error. What stays the same in the scan, and what one row changes?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 88
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
