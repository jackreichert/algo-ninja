# Dock light

A loading dock light is always in one mode. Report the mode after a log of events, or report that the log is illegal.

## Contract

```python
def dock_light(events: list[str]) -> str | None:
```

```javascript
export function dockLight(events) {}
```

The light starts `red`. Each event is one word.

- `arrive` moves `red` to `amber`.
- `clear` moves `amber` to `green`.
- `leave` moves `green` to `red`.

Return the mode after the last event. Return `None` when an event is not one of those three words, or when the word is not legal in the mode the light is in. The same word can be legal in one mode and illegal in another.

An empty log stays `red`. Leave `events` unchanged.

In JavaScript, use `null` for `None`.

## Examples

```python
dock_light([]) == "red"
dock_light(["arrive", "clear"]) == "green"
dock_light(["arrive", "clear", "leave"]) == "red"
dock_light(["clear"]) is None
dock_light(["arrive", "arrive"]) is None
dock_light(["arrive", "leave"]) is None
dock_light(["arrive", "clear", "clear"]) is None
```

`arrive` then `arrive` is illegal because the second `arrive` happens while the light is amber.

## Constraints

- `0 <= len(events) <= 100_000`
- Aim for one pass. The extra memory stays fixed when the log grows. The light has three modes.

## In the interview

The dock adds a mode, `hold`, between amber and green. `clear` now moves `amber` to `hold`, and a new word `release` moves `hold` to `green`. Which part of your solution would you edit, and which part would you leave alone?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test dock-light
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
