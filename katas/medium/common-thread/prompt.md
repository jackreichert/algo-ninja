# Common thread

Return the length of the longest sequence of characters shared by `left` and `right` in the same order.

## Contract

```python
def common_thread(left: str, right: str) -> int:
```

```javascript
export function commonThread(left, right) {}
```

You may skip characters in either label. Each position can contribute at most once. Compare Unicode code points case-sensitively and count the matched code points.

Return `0` if either label is empty or the labels have no matches.

## Examples

`common_thread("axb", "ayb")` is `2`. Skip `x` and `y` to get `ab`.

`common_thread("ace", "abcde")` is `3`. The thread is `a`, `c`, `e`.

`common_thread("axbycz", "abc")` is `3`.

`common_thread("abc", "def")` is `0`.

`common_thread("abc", "abc")` is `3`.

`common_thread("", "abc")` is `0`.

`common_thread("A", "a")` is `0`.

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
