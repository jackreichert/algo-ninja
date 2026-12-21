# Covering window

Return the shortest contiguous slice of `label` that contains every character in `need` at least as many times as `need` does.

## What qualifies

A slice is a stretch of neighboring characters. You may not skip a character and keep the ends. Extra characters are allowed. They stay in the slice, and they count toward its length.

Order inside `need` does not matter. Counts do. `"ab"` and `"ba"` ask for the same slice: one `a` and one `b`, in either order. `"aa"` asks for two `a`s. One `a` is not enough.

Matching is case-sensitive.

Choose the shortest slice that meets the counts. If several slices share that shortest length, return the one that starts earliest. A later short slice beats an earlier long one. The earliest start matters only after the length is tied.

Return the characters of that slice, not its indexes. Return `""` when no slice qualifies. If `need` is empty, return `""`. Do not treat an empty `need` as a match for a slice of `label`.

## Contract

```python
def covering_window(label: str, need: str) -> str:
```

```javascript
export function coveringWindow(label, need) {}
```

## Examples

```python
covering_window("xxayybya", "ab") == "bya"
covering_window("abccba", "ab") == "ab"
covering_window("aab", "ab") == "ab"
covering_window("abc", "aa") == ""
covering_window("aba", "aa") == "aba"
covering_window("ab", "ba") == "ab"
covering_window("aaaa", "aa") == "aa"
covering_window("abc", "") == ""
```

In `"xxayybya"`, `"ayyb"` contains one `a` and one `b`, but it is four characters. `"bya"` also contains them, in three characters. The `y` is an extra and stays. `"bya"` is shorter, so it wins even though `"ayyb"` starts earlier.

In `"abccba"`, `"ab"` and `"ba"` both have length 2. `"ab"` starts earlier, so it wins. `"ba"` is not the answer.

In `"aab"`, `"aab"` qualifies and starts first, but `"ab"` is shorter. The shortest slice wins.

`"aba"` is the only slice with two `a`s. The middle `b` stays. `"aaaa"` only needs two `a`s, so the result has length 2. The earliest such slice is the first two characters.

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
