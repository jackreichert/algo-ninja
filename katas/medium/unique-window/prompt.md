# Unique window

Find the length of the longest contiguous part of `log` in which no character occurs more than once.

## Contract

```python
def longest_unique_span(log: str) -> int:
```

```javascript
export function longestUniqueSpan(log) {}
```

Return the length in Unicode code points. Matching is case-sensitive, and spaces count as characters. Return `0` for an empty log.

## Examples

```python
longest_unique_span("abcabcbb") == 3
longest_unique_span("bbbb") == 1
longest_unique_span("pwwkew") == 3
longest_unique_span("") == 0
longest_unique_span("abba") == 2
```

In `"pwwkew"`, `"wke"` has length 3. The letters in `"pwke"` are distinct, but they skip a character.

## Constraints

- `0 <= len(log) <= 100_000`
- Aim for one pass and O(k) extra memory, where k is the number of distinct characters seen so far.

## In the interview

Suppose the log arrives in chunks. Could processing each chunk independently miss the answer? Explain what your approach needs when a new chunk arrives.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 27
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
