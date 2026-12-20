# Needle scan

Return the earliest position where `needle` appears as a contiguous sequence in `haystack`.

## Contract

```python
def needle_scan(haystack: str, needle: str) -> int:
```

```javascript
export function needleScan(haystack, needle) {}
```

Match Unicode code points exactly, including case. Count positions from zero in code points. A character such as `😀` counts as one position in both languages.

Return `0` for an empty needle, even in an empty haystack. Return `-1` if there is no match.

## Examples

```python
needle_scan("abcabca", "bca") == 1
needle_scan("aaaa", "aa") == 0
needle_scan("abc", "") == 0
needle_scan("abc", "d") == -1
```

In `'abcabca'`, `'bca'` starts at positions 1 and 4. Return `1`.

## Constraints

- `0 <= len(haystack), len(needle) <= 100_000`
- Aim for O(len(haystack) + len(needle)) time.

## In the interview

How would you report all matching positions, including overlaps? What should the result be for `'aaaa'` and `'aa'`?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 71
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
