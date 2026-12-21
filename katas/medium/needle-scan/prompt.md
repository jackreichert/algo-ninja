# Needle scan

Return the earliest position where `needle` appears as a block inside `haystack`.

## What you are given

`haystack` is the text you search. `needle` is the block you look for.

A block is contiguous. Its characters sit next to each other, in order. Nothing inside the block is skipped. Other characters may sit before the block and after it.

A position counts characters from zero. A Unicode code point is one character. `é` is one character. `😀` is one character in both languages. In JavaScript, the two storage units of an emoji are still one position.

Match the characters exactly. `A` is not `a`.

## Contract

```python
def needle_scan(haystack: str, needle: str) -> int:
```

```javascript
export function needleScan(haystack, needle) {}
```

Return the smallest index at which a block equal to `needle` begins. If the block begins in more than one place, return the earliest index.

An empty needle is found at index `0`, even when the haystack is empty. Return `-1` when no block matches. A needle longer than the haystack does not match, unless that needle is empty.

## Examples

```text
a b c a b c a
0 1 2 3 4 5 6
  b c a
        b c a
```

`needle_scan("abcabca", "bca")` is `1`. The same block also begins at `4`. Return `1`.

```python
needle_scan("aaaa", "aa") == 0
needle_scan("aaa", "aa") == 0
needle_scan("abacaba", "aca") == 2
needle_scan("abc", "") == 0
needle_scan("", "") == 0
needle_scan("abc", "d") == -1
needle_scan("abc", "abcd") == -1
needle_scan("éé", "é") == 0
```

In `"aaaa"`, the block `"aa"` begins at 0, at 1, and at 2. Those blocks overlap. Return `0`.

In `"abacaba"`, `"aca"` begins at index 2. The `a` at index 0 is followed by `b`, not by `c`.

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
