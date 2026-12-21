# Unique window

Find the length of the longest contiguous stretch of `log` in which no character occurs more than once.

## What a stretch is

Contiguous means the characters sit next to each other. You may not skip a character in the middle. In `"pwwkew"`, the letters of `"pwke"` are all different, but that spelling skips a character. It does not count. The neighboring stretch `"wke"` has length 3.

The length is how many characters a person counts, one by one. A space is a character. `A` and `a` are different, so `"Aa"` has length 2.

`😀` is one character. In JavaScript, the string's `.length` counts that emoji as two units. Do not use that count. In `"😀a😀b"`, the stretch `"a😀b"` is three different characters, so the length is 3.

An earlier copy that is outside the stretch does not spoil it. `"abca"` contains two `a`s, so the whole string does not qualify. `"abc"` and `"bca"` do. The length is 3, not 2. `"tmmzuxt"` has a repeated `m` and a repeated `t`. The neighboring stretch `"mzuxt"` still has five different characters. The length is 5.

Return `0` for an empty log.

## Contract

```python
def longest_unique_span(log: str) -> int:
```

```javascript
export function longestUniqueSpan(log) {}
```

## Examples

```python
longest_unique_span("abcabcbb") == 3
longest_unique_span("bbbb") == 1
longest_unique_span("pwwkew") == 3
longest_unique_span("") == 0
longest_unique_span("abba") == 2
longest_unique_span("a") == 1
longest_unique_span("abcdef") == 6
longest_unique_span("dvdf") == 3
longest_unique_span("a b a") == 3
longest_unique_span("Aa") == 2
longest_unique_span("abca") == 3
longest_unique_span("tmmzuxt") == 5
longest_unique_span("😀a😀b") == 3
```

`"abcabcbb"` repeats inside every stretch longer than `"abc"`. `"bbbb"` never has two different characters side by side. `"abba"` can use `"ab"` or `"ba"`, not `"abb"` or `"bba"`.

`"dvdf"` can use `"vdf"`. The stretches `"dv"` and `"df"` are shorter. `"a b a"` can use `"a b"`, `" b "`, or `"b a"`. Each of those is three characters, and the space counts. The whole string repeats `a`.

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
