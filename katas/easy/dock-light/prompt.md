# Dock light

A loading dock light is always in one mode. Report the mode after a log of events, or report that the log is illegal.

## What a mode is

The light has three modes: `red`, `amber`, and `green`. It starts `red`. An event is one word, matched exactly. `Arrive` is not `arrive`. An empty string is not a word. The mode name `green` is not an event. It does not set the light.

```text
red --arrive--> amber --clear--> green --leave--> red
```

Any other step is illegal. `leave` while red is illegal. `arrive` while amber is illegal. `clear` while green is illegal. `arrive` while green is illegal. The same word can be legal in one mode and illegal in another.

An illegal event rejects the whole log. Do not skip it and keep reading.

## Contract

```python
def dock_light(events: list[str]) -> str | None:
```

```javascript
export function dockLight(events) {}
```

- `arrive` moves `red` to `amber`.
- `clear` moves `amber` to `green`.
- `leave` moves `green` to `red`.

Return the mode after the last event. Return `None` when an event is not one of those three words, or when the word is not legal in the mode the light is in.

The light may go around the cycle more than once. An empty log stays `red`. Leave `events` unchanged, including when the result is `None`.

In JavaScript, use `null` for `None`.

## Examples

```python
dock_light([]) == "red"
dock_light(["arrive", "clear"]) == "green"
dock_light(["arrive", "clear", "leave"]) == "red"
dock_light(["arrive", "clear", "leave", "arrive"]) == "amber"
dock_light(["clear"]) is None
dock_light(["leave"]) is None
dock_light(["arrive", "arrive"]) is None
dock_light(["arrive", "leave"]) is None
dock_light(["arrive", "clear", "clear"]) is None
dock_light(["arrive", "clear", "arrive"]) is None
dock_light(["Arrive"]) is None
dock_light(["green"]) is None
dock_light(["arrive", ""]) is None
```

`arrive` then `arrive` is illegal because the second `arrive` happens while the light is amber. `arrive` then `leave` is illegal because `leave` is legal only from green. After `arrive`, `clear`, `leave`, the light is red again, so another `arrive` ends on amber.

## Constraints

- `0 <= len(events) <= 100_000`
- Aim for one pass. The extra memory stays fixed when the log grows. The light has three modes.

## In the interview

The dock adds a mode, `hold`, between amber and green. `clear` now moves `amber` to `hold`, and a new word `release` moves `hold` to `green`. Which part of your solution would you edit, and which part would you leave alone?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 87
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
