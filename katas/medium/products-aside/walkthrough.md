# Walkthrough: Products aside

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

For each index, the product of all the other values. No division.

### Gotchas

- Dividing by zero, or skipping zeros with a special case you then get wrong when there are two zeros.
- Including the current value in the left product before you write the cell.
- Using the output array as the right-running product and overwriting a left product you still need. Write the product into the cell, then update the running value from the input, not from the output.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

For each index, multiply every other value. O(n²). A full product divided by the current value is O(n), and it is banned. It also crashes or lies when a value is 0.

### Insight

`output[i] = (product of values before i) * (product of values after i)`.

First walk left to right. Write the running product of everything already seen. The first position gets 1, the empty product.

Then walk right to left with a second running product. Multiply it into the output, then include the current value for the next step to the left.

Zeros fall out. A zero on the left makes every later left-product zero. A zero on the right makes every earlier right-product zero. The position of the only zero gets the product of the other side, because its own zero is not in either running product when that cell is written.

### Walk `[1, 2, 3, 4]`

Left pass writes `[1, 1, 2, 6]`.

Right pass:

- Index 3, right product 1. Output 6. Right becomes 4.
- Index 2, multiply by 4. Output 8. Right becomes 12.
- Index 1, multiply by 12. Output 12. Right becomes 24.
- Index 0, multiply by 24. Output 24.

`[24, 12, 8, 6]`.

### Cost

- Time: O(n).
- Memory: O(n) for the answer. The two running products are O(1).

## 3. The code

Write this version on the sheet.

### Best solution

```python
def products_aside(values: list[int]) -> list[int]:
    output = [1] * len(values)
    left = 1
    for index, value in enumerate(values):
        output[index] = left
        left *= value
    right = 1
    for index in range(len(values) - 1, -1, -1):
        output[index] *= right
        right *= values[index]
    return output
```

This is the same code as `reference.py`.

## Follow-ups

- Division is allowed, and you must define zero. Count the zeros. More than one zero means an all-zero answer. One zero means only that index is non-zero. No zeros means divide the total.
- The same prefix idea in one dimension is a prefix-sum array. A range sum is then `prefix[right] - prefix[left]`.
- Product of a range that can include zeros and must answer many queries. Store prefix products per segment between zeros, or use logarithms if you can accept precision limits. Say the precision limit out loud.

## Close the interview

"No division. Each answer is the product to its left times the product to its right. I write the left products in one pass and multiply the right products in a second pass. Zeros need no special case."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
