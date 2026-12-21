# Radix sort

Sort non-negative integers with decimal radix sort, least significant digit first.

## What you return

Return a new list in ascending numeric order. Keep every copy of a repeated value.

Leave `values` unchanged, including when it is already sorted or empty. The returned list is a different object. An empty input returns a new empty list.

The order is numeric. It is not dictionary order of the decimal spelling. As text, `"10"` comes before `"2"`. Numeric order puts `2` before `10`.

A negative value raises `ValueError`. It is not a value you place in the list. Check the values you were given. Do not change the caller's list on the way to the error.

## How the sort works

Use base 10. A pass looks at one decimal place. The ones place is the remainder when the value is divided by 10. The tens place is the next digit, then the hundreds, and so on. A number that does not have that digit has a 0 there. `5` has ones digit 5 and tens digit 0.

Each pass is a counting sort on that digit alone, digits 0 through 9. Write the values out from digit 0 to digit 9. Values that share a digit stay in the order they had before this pass. That is the stable part. A pass that rearranges ties can put a smaller number after a larger one, and later passes will not fix it.

Start with the ones place. Then the tens place. Continue until every digit of the largest value has been used. `d` in the constraints is how many digits that largest value has. `0` has one digit.

Do this on a working copy. The caller's list stays as it was.

## Contract

```python
def radix_sort(values: list[int]) -> list[int]:
```

```javascript
export function radixSort(values) {}
```

Implement the sort in your sheet. The tests read the whole file, comments included.

- In `solution.py`, the tests reject `sorted(`, `.sort(`, and `heapq`.
- In `solution.js`, the tests reject `.sort(` and `.toSorted(`.

In JavaScript, throw `Error` for `ValueError`.

## Examples

```python
radix_sort([32, 5, 41, 8]) == [5, 8, 32, 41]
radix_sort([0, 10, 2]) == [0, 2, 10]
radix_sort([]) == []
```

Start with `32, 5, 41, 8`. Ones digits: 2, 5, 1, 8. A stable ones pass orders them by that digit: `41, 32, 5, 8`. Tens digits of that list: 4, 3, 0, 0. A stable tens pass keeps `5` ahead of `8`, because both have tens digit 0 and `5` was already first. The result is `5, 8, 32, 41`. If the tens pass let `8` pass `5`, the list would be wrong.

`[0, 10, 2]` is `0`, then `2`, then `10`. Dictionary order would put `10` before `2`. That is not this sort.

The caller's list stays `[0, 10, 2]`. The result is a new list. `[0, 0]` keeps both zeros. `[1, 2, 3, 4]` returns a new list in that same order.

`radix_sort([-1, 2])` raises. `radix_sort([1, -1])` raises. A negative anywhere in the list is an error.

## Constraints

- `0 <= len(values) <= 100_000`
- Every value is `>= 0`. A negative raises `ValueError`.
- Aim for O(d (n + 10)), where d is the number of digits in the largest value.
- Use the least-significant-digit variant with stable counting sort for each digit.

## In the interview

How would processing two digits per pass affect your time and space costs?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 69
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
