# Edit span

Two labels can be edited by inserting a character, deleting a character, or replacing a character. Each edit costs one. Return the fewest edits that turn the left label into the right label.

## Contract

```python
def edit_span(left: str, right: str) -> int:
```

```javascript
export function editSpan(left, right) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

Matching is case-sensitive and counts Unicode code points. Two empty labels cost 0. Turning an empty label into the other costs the length of the other.

## Examples

```python
edit_span("kit", "sit") == 1
edit_span("abc", "ac") == 1
edit_span("", "ab") == 2
edit_span("ab", "ab") == 0
```

`kit` to `sit` is one replacement. `abc` to `ac` is one deletion.

## Constraints

- `0 <= len(left), len(right) <= 500`
- Aim for a table of those two lengths.

## In the interview

You want one actual sequence of edits, not only the count. What do you store in the table so you can walk back from the corner?

```bash
uv run dojo test 81
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
