# Edit span

Return the fewest single-character edits that turn `left` into `right`.

## What one edit is

A label is a string of characters. A Unicode code point is one character. `é` is one character. An emoji is one character, even when JavaScript stores it as two units.

One edit does one of these things. Each costs 1.

- Insert one character at the front, at the end, or between two characters.
- Delete one character.
- Replace one character with a different character.

Matching is case-sensitive. `A` and `a` are different characters.

Swapping two neighboring characters is not one edit. A swap would need more than one of the edits above. The function returns only the count.

Identical labels cost `0`. If either label is empty, the cost is the number of characters in the other label. Each of those characters must be inserted, or each must be deleted.

## Contract

```python
def edit_span(left: str, right: str) -> int:
```

```javascript
export function editSpan(left, right) {}
```

Return the smallest number of edits that can make the two labels equal.

## Examples

```python
edit_span("kit", "sit") == 1
edit_span("abc", "ac") == 1
edit_span("cat", "cast") == 1
edit_span("cat", "dog") == 3
edit_span("", "ab") == 2
edit_span("a", "") == 1
edit_span("ab", "ab") == 0
edit_span("é", "e") == 1
```

`kit` to `sit` replaces `k` with `s`. `abc` to `ac` deletes `b`. `cat` to `cast` inserts `s`. `cat` to `dog` replaces each character. `é` to `e` is one replacement. An empty label to `ab` is two insertions. `a` to an empty label is one deletion.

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
