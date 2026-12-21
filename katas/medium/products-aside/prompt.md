# Products aside

Return a new list of the same length. Each entry is the product of every input value except the value at that same index.

## What a product means

The result is not sorted. Index `i` of the result belongs to index `i` of the input.

At index `i`, multiply every value in `values` except `values[i]`. Skip that one occurrence. Do not skip a different slot just because it holds the same number. A second `0` still multiplies. So does a second `3`.

A product that includes a `0` is `0`. A negative times a negative is positive. One negative factor makes the product negative. Zero is a factor like any other number. It is not a missing value.

If the slot you skip is the only one, there is nothing left to multiply. The product of no factors is `1`. It is not `0`. An empty sum is `0`. An empty product is `1`.

An empty input has no indexes. The result is `[]`.

Leave `values` unchanged. Do not use division.

## Contract

```python
def products_aside(values: list[int]) -> list[int]:
```

```javascript
export function productsAside(values) {}
```

Return the new list of products.

## Examples

```python
products_aside([1, 2, 3, 4]) == [24, 12, 8, 6]
products_aside([0, 1, 2]) == [2, 0, 0]
products_aside([0, 0, 2]) == [0, 0, 0]
products_aside([]) == []
products_aside([7]) == [1]
```

`[1, 2, 3, 4]` gives `[24, 12, 8, 6]`.

- Index 0 skips `1` and multiplies `2 * 3 * 4`.
- Index 1 skips `2` and multiplies `1 * 3 * 4`.
- Index 2 skips `3` and multiplies `1 * 2 * 4`.
- Index 3 skips `4` and multiplies `1 * 2 * 3`.

`[0, 1, 2]` gives `[2, 0, 0]`. The first product is `1 * 2`. Each of the other two still multiplies the `0`.

`[0, 0, 2]` gives `[0, 0, 0]`. Skipping one `0` still leaves the other `0` in the product. The last product is `0 * 0`.

`[-1, 2, -3]` gives `[-6, 3, -2]`.

- Skip `-1`: `2 * -3 = -6`.
- Skip `2`: `-1 * -3 = 3`.
- Skip `-3`: `-1 * 2 = -2`.

`[-2, 0, 3]` gives `[0, -6, 0]`. The middle product skips the only zero, so `-2 * 3 = -6`. The other two products still include the zero.

`[]` gives `[]`.

`[7]` gives `[1]`. The `7` is skipped, and no factors remain.

`products_aside([2, 3, 4])` returns `[12, 8, 6]`. The list you passed is still `[2, 3, 4]`.

## Constraints

- `0 <= len(values) <= 100_000`
- Aim for O(n) time. The output may use O(n) memory. Extra working memory should be O(1) besides that output.

## In the interview

How does your solution meet the memory bound? Explain why it works with one zero and with two zeros.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 06
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
