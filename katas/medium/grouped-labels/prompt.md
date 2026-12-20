# Grouped labels

Group labels that contain exactly the same characters with the same frequencies, in any order.

## Contract

```python
def grouped_labels(words: list[str]) -> list[list[str]]:
```

```javascript
export function groupedLabels(words) {}
```

Return a list of groups. Order groups by their first appearance in `words`. Within each group, preserve input order and keep every duplicate.

Matching is case-sensitive. Empty strings belong together. Return `[]` if the input contains no labels.

## Examples

```python
grouped_labels(["eat", "tea", "tan", "ate", "nat", "bat"]) == [
    ["eat", "tea", "ate"],
    ["tan", "nat"],
    ["bat"],
]
grouped_labels(["", ""]) == [["" , ""]]
grouped_labels([]) == []
```

In the first example, `"ate"` belongs with `"eat"` and `"tea"` even though `"tan"` appears before it.

## Constraints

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
