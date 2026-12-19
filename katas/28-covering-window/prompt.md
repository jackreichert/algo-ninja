# Covering window

A label must cover a required multiset of characters. Order in the requirement does not matter. Extra characters in the label are allowed. Return the shortest slice of the label that covers the requirement. If several slices share that length, return the leftmost. If none exists, return an empty string.

## Contract

```python
def covering_window(label: str, need: str) -> str:
```

```javascript
export function coveringWindow(label, need) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

Matching is case-sensitive and counts copies. Need `"aa"` is not covered by a single `a`. An empty requirement is covered by an empty slice.

## Examples

```python
covering_window("xxayybya", "ab") == "bya"
covering_window("abccba", "ab") == "ab"
covering_window("abc", "aa") == ""
covering_window("aba", "aa") == "aba"
covering_window("abc", "") == ""
```

`"ayyb"` also covers `"ab"`, and it is longer than `"bya"`.

## Constraints

- `0 <= len(label), len(need) <= 100_000`
- Aim for one pass with a window, O(n) time, and memory proportional to the distinct characters in the requirement.

## In the interview

The requirement is a set, not a multiset: one `a` covers `"aa"`. What changes in the counts?

```bash
uv run dojo test 28
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
