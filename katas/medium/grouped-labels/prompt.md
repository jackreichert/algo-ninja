# Grouped labels

Group labels that contain exactly the same characters, with the same count of each character, in any order.

## What belongs together

`"eat"`, `"tea"`, and `"ate"` belong together. Each has one `e`, one `a`, and one `t`. The spelling can differ. The counts cannot.

`"aba"` and `"baa"` belong together: `a` twice and `b` once. `"ab"` does not. It has one `a` and one `b`. `"aa"` and `"a"` do not belong together. `"aa"` and another `"aa"` do.

Matching is case-sensitive. `"Ab"` and `"bA"` belong together. `"ab"` is a different group, because `A` and `a` are different characters.

An empty string has no characters. Empty strings belong together.

Keep each label spelled the way it arrived. You are grouping the input strings, not rewriting them as sorted letters.

Order the groups by the first time that group appears in `words`. A later label joins the group that already started. It does not start a new group, and it does not have to sit next to the earlier match.

Inside a group, keep the order the labels had in the input. Keep every duplicate as its own entry.

This is not alphabetical order. It is not "labels that happen to be neighbors." Return `[]` when there are no labels.

## Contract

```python
def grouped_labels(words: list[str]) -> list[list[str]]:
```

```javascript
export function groupedLabels(words) {}
```

## Examples

```python
grouped_labels(["eat", "tea", "tan", "ate", "nat", "bat"]) == [
    ["eat", "tea", "ate"],
    ["tan", "nat"],
    ["bat"],
]
grouped_labels(["bat", "tab", "act"]) == [["bat", "tab"], ["act"]]
grouped_labels(["Ab", "bA", "ab"]) == [["Ab", "bA"], ["ab"]]
grouped_labels(["aa", "aa"]) == [["aa", "aa"]]
grouped_labels(["a"]) == [["a"]]
grouped_labels(["", "aba", "ab", "", "baa"]) == [["", ""], ["aba", "baa"], ["ab"]]
grouped_labels(["", ""]) == [["", ""]]
grouped_labels([]) == []
```

In the first list, `"ate"` belongs with `"eat"` even though `"tan"` appears before it. `"tan"` started its own group earlier, and `"nat"` joins that group.

`["bat", "tab", "act"]` does not put `"act"` first. `"bat"` appeared first. The two copies of `"aa"` stay two entries in one group.

In `["", "aba", "ab", "", "baa"]`, the second `""` joins the first group. `"baa"` joins `"aba"`. `"ab"` stays in the group that started between them.

## Constraints

- Leave the input data unchanged.
- `0 <= len(words) <= 10_000`
- Each label contains at most 100 characters.
- For a fixed alphabet, aim for linear time in the number of labels plus their total length. If your cost depends on alphabet size, explain how.

## In the interview

How would your time and memory costs change if labels could include any Unicode character instead of just lowercase English letters?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 26
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
