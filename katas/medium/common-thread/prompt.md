# Common thread

Return the length of the longest character sequence that appears in both labels, in the same order.

## What a thread is

`left` and `right` are labels. A thread is a sequence of characters you can read in both, from left to right.

You may skip characters in either label. The characters you keep do not have to sit next to each other. You may not reorder them. A character taken from the right of another cannot be placed before it.

Each position in a label is used at most once. You cannot match one character to two characters in the other label.

Count Unicode code points, one character each. `😀` is one character, not two. Match exactly. `A` is not `a`.

Return the length of the thread, not the characters.

## Contract

```python
def common_thread(left: str, right: str) -> int:
```

```javascript
export function commonThread(left, right) {}
```

Return `0` when either label is empty. Return `0` when the labels share no character that can sit in one common order.

## Examples

```python
common_thread("axb", "ayb") == 2
```

`common_thread("axb", "ayb")` is `2`. Skip `x` and `y`. The thread is `a`, then `b`.

`common_thread("ace", "abcde")` is `3`. The thread is `a`, `c`, `e`. The `b` and `d` in the second label are skipped.

`common_thread("axbycz", "abc")` is `3`. The thread is `a`, `b`, `c`.

`common_thread("ac", "abc")` is `2`. Skip `b` in the second label.

`common_thread("abc", "cba")` is `1`. Both labels use `a`, `b`, and `c`, and the order is reversed. Any two of those characters appear in opposite order in the two labels. A thread cannot keep both. The longest thread has one character.

`common_thread("ab", "ba")` is `1`. `common_thread("aa", "a")` is `1`. The second `a` in the first label has no unused `a` left in the second.

`common_thread("abc", "def")` is `0`. `common_thread("abc", "abc")` is `3`.

`common_thread("", "abc")` is `0`. `common_thread("abc", "")` is `0`. `common_thread("A", "a")` is `0`.

`common_thread("a😀xb", "y😀b")` is `2`. Skip `a` and `x` on the left, and skip `y` on the right. The thread is the emoji, then `b`. The emoji counts as one character.

## Constraints

- Each label is at most a few hundred characters.
- Aim for O(m × n) time for labels of lengths m and n.

## In the interview

One label is much shorter than the other. How little memory can you use for the length alone? What changes if you also need the sequence?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 80
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
