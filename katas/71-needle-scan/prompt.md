# Needle scan

Find the first index where `needle` occurs inside `haystack`. Characters must match in order, with nothing skipped. Return `-1` when the needle does not occur. An empty needle occurs at index 0.

## Contract

```python
def needle_scan(haystack: str, needle: str) -> int:
```

```javascript
export function needleScan(haystack, needle) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

Match Unicode code points. The index is a code-point index, not a UTF-16 code-unit index.

## Examples

```python
needle_scan("abcabca", "bca") == 1
needle_scan("aaaa", "aa") == 0
needle_scan("abc", "") == 0
needle_scan("abc", "d") == -1
```

## Constraints

- `0 <= len(haystack), len(needle) <= 100_000`
- Aim for O(len(haystack) + len(needle)). Checking every start is the slow version.

## In the interview

A rolling hash can skip starts that cannot match. What does it cost you when two different windows share a hash?

```bash
uv run dojo test 71
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
