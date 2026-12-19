# Unique window

A deploy log is one string. Find the length of the longest contiguous stretch in which every character appears once.

## Contract

```python
def longest_unique_span(log: str) -> int:
```

```javascript
export function longestUniqueSpan(log) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

Return that length. An empty log has length 0.

Count Unicode code points. Matching is case-sensitive. A space is a character.

## Examples

```python
longest_unique_span("abcabcbb") == 3
longest_unique_span("bbbb") == 1
longest_unique_span("pwwkew") == 3
longest_unique_span("") == 0
longest_unique_span("abba") == 2
```

## Constraints

- `0 <= len(log) <= 100_000`
- Aim for one pass and O(k) extra memory, where k is the number of distinct characters seen so far.

## In the interview

Trace the left edge of your window through `abba`. What goes wrong if the final `a` moves that edge backward? How would you process the same text in chunks?

```bash
uv run dojo test 27
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
