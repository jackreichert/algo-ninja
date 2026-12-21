# One edit

Return whether `left` can become `right` with at most one edit. An edit is one insert, one delete, or one replace. Edit span, kata 81, counts every edit. This only asks whether the distance is at most 1.
Identical strings are true. They use no edit. A second mismatch is false. Empty strings are one insert apart when one side has a single character, and true when both are empty.

## Contract

```python
def one_edit(left: str, right: str) -> bool:
```

```javascript
export function oneEdit(left, right) {}
```

In JavaScript, use `true` and `false`.

## Examples

```python
one_edit("pale", "ple") is True
one_edit("pales", "pale") is True
one_edit("pale", "bale") is True
one_edit("pale", "bake") is False
one_edit("", "") is True
one_edit("a", "") is True
```

`pale` to `ple` deletes one `a`. `pales` to `pale` inserts one `s`. `pale` to `bale` replaces `p`. `pale` to `bake` needs two replacements, so it is false. Two empty strings need nothing.

## Constraints

- Each string is at most `100_000` characters.
- One pass is enough. Do not build a distance table.
- Match characters exactly. Return a boolean.

## In the interview

How would your tests change if the caller required exactly one edit?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 126
```
