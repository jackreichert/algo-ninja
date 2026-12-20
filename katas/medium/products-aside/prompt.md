# Products aside

Return a new list where each entry is the product of all input elements except the one at the same index.

## Contract

```python
def products_aside(values: list[int]) -> list[int]:
```

```javascript
export function productsAside(values) {}
```

Exclude only that occurrence, even if its value appears elsewhere. Include zeros in the product like any other factor. Leave `values` unchanged and do not use division.

Return `[]` for an empty list. A single element gives `[1]` because the product of no factors is 1.

## Examples

```python
products_aside([1, 2, 3, 4]) == [24, 12, 8, 6]
products_aside([0, 1, 2]) == [2, 0, 0]
products_aside([0, 0, 2]) == [0, 0, 0]
products_aside([]) == []
products_aside([7]) == [1]
```

For `[0, 1, 2]`, the first product is `1 × 2`. Each of the other two products includes the zero.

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
