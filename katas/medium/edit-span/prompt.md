# Edit span

Return the fewest single-character edits needed to turn `left` into `right`.

## Contract

```python
def edit_span(left: str, right: str) -> int:
```

```javascript
export function editSpan(left, right) {}
```

One edit inserts, deletes or replaces one Unicode code point anywhere in the label. Each edit costs one. Matching is case-sensitive. Swapping adjacent characters is not a single edit.

Identical labels cost `0`. If either label is empty, the cost is the length of the other in code points.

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
- Aim for O(m × n) time for labels of lengths m and n.

## In the interview

How would you return a shortest sequence of edits? Give two equally short ways to change `ab` into `ba`.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 81
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
