# Bracket match

Decide whether every bracket in `text` belongs to one complete pair, nested or side by side, and none of the pairs cross.

## What a pair means

Three shapes are allowed. `(` closes with `)`. `[` closes with `]`. `{` closes with `}`. A closer matches an opener only when the shape is the same. `(` does not close with `]`.

Read the text from left to right. An opener starts a pair that is not finished yet. The opener you must close next is the one that started most recently and is still open. A closer finishes that pair only. An older pair waits.

```text
( [ ] )     the square pair sits inside the round pair
( [ ) ]     the pairs cross
```

Side by side is fine. `()[]` finishes the round pair before the square pair starts. Nested is fine. `{[()]}` finishes the inner pair before the outer one.

Crossing is not fine. In `([)]`, the `)` arrives while the `[` is still open. The round pair would close before the square pair that started inside it.

A closer with nothing open is a failure. An opener that is still open at the end is a failure. One failure is enough. The rest of the string does not repair it.

Any other character is a failure, including a space. Brackets do not skip letters or whitespace. The empty string has no bracket left open and no stray closer. It is valid.

## Contract

```python
def brackets_match(text: str) -> bool:
```

```javascript
export function bracketsMatch(text) {}
```

Return true when the brackets match, and false otherwise. Python uses `True` and `False`. JavaScript uses `true` and `false`.

## Examples

```python
brackets_match("([]){}") is True
brackets_match("([)]") is False
brackets_match("(") is False
brackets_match("") is True
brackets_match("a") is False
```

`"([]){}"` is true. The square pair is inside the round pair, and that whole pair finishes before the curly pair.

`"([)]"` is false. The pairs cross.

`"("` is false. The opener never closes. `"((())"` is false for the same reason. One opener is still open at the end.

`""` is true.

`"a"` is false. A letter is not a bracket. `"[ ]"` is false. The space between the brackets is not ignored.

`"{[()]}"` is true. `"()[]"` is true. `"([{}])"` is true.

`"}"` is false. A closer arrives with nothing open. `"())"` is false. The last `)` has nothing left to close.

`"(]"` is false. The closer is the wrong shape.

## Constraints

- `0 <= len(text) <= 100_000`
- Aim for one pass and O(n) extra memory.

## In the interview

How would you report the first position where a valid completion becomes impossible? What would you report if the string ends with an unfinished pair?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 14
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
