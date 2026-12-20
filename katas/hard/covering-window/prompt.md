# Covering window

Return the shortest contiguous slice of `label` that contains every character in `need` at least as many times as it appears there.

## Contract

```python
def covering_window(label: str, need: str) -> str:
```

```javascript
export function coveringWindow(label, need) {}
```

Characters can occur in any order, and the slice may include extra characters. Matching is case-sensitive. For example, `"aa"` requires two occurrences of `a`.

If several shortest slices qualify, return the one that starts earliest. Return `""` if no slice qualifies or if `need` is empty.

## Examples

```python
covering_window("xxayybya", "ab") == "bya"
covering_window("abccba", "ab") == "ab"
covering_window("abc", "aa") == ""
covering_window("aba", "aa") == "aba"
covering_window("abc", "") == ""
```

In the first example, `"bya"` is shorter than `"ayyb"`. In the second, `"ab"` and `"ba"` tie, so the earlier `"ab"` wins.

## Constraints

- `0 <= len(label), len(need) <= 100_000`
- Aim for one pass over the label, O(len(label) + len(need)) time and extra memory proportional to the number of distinct characters in `need`.

## In the interview

Suppose the caller wants all starting positions tied for the shortest qualifying slice. How would that affect the time and memory bounds?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 28
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
