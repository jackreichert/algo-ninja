# Common thread

Find the longest sequence of characters that appears in both labels in the same order. You may skip characters in either label. Return the length in Unicode code points.

## Contract

```python
def common_thread(left: str, right: str) -> int:
```

```javascript
export function commonThread(left, right) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

An empty label shares nothing. Matching is case sensitive.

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
- Fill a table. A recursive walk without memory will not finish on the long cases.

## In the interview

You only need the length and one label is much shorter than the other. How little memory can you use? Which information would you lose if you later had to return a shared sequence?

```bash
uv run dojo test 80
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
