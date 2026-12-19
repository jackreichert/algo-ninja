# Grouped labels

Two labels are the same family when they use the same letters the same number of times. `eat` and `tea` are one family. `eat` and `tan` are not.

Group the labels. Keep the order of labels inside a family as they appeared in the input. Order the families by the first time each family appears.

## Contract

```python
def grouped_labels(words: list[str]) -> list[list[str]]:
```

```javascript
export function groupedLabels(words) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

Letters are case-sensitive. An empty string is a label. Its family is other empty strings.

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

## Constraints

- `0 <= len(words) <= 10_000`
- Each word is at most 100 characters.
- Aim for O(total characters) with a count key, or O(total characters log alphabet) with a sort key. Say which one you used.

## In the interview

Compare grouping short labels over a fixed alphabet with grouping long labels containing arbitrary Unicode characters. How would you represent a group key without confusing different character counts?

```bash
uv run dojo test 26
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
