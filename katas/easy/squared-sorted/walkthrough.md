# Walkthrough: Squared sorted

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

Square every value in a sorted list and return the squares in sorted order.

### Gotchas

- Squaring in place and expecting the list to stay sorted. Negatives move.
- Filling the answer from the front. The ends give you the largest square, not the smallest, unless you compare the other way and write forward into a structure you then reverse.
- Using `**` on a huge integer without comment. In Python it is fine. In a language with fixed-width integers, say whether the square can overflow.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Square each value, then sort. Correct. O(n log n). The input is already sorted, so the extra log factor is the thing to remove.

### Insight

After squaring, the largest result is the value with the largest absolute value. In a sorted list that value sits at the left end or the right end.

Put a pointer on each end. Write the larger square into the back of the answer. Move the pointer you used. Repeat until the answer is full.

Ties do not matter for correctness. Either end can be written first when the absolute values match.

### Walk `[-4, -1, 0, 3, 10]`

- abs(10) is larger than abs(-4). Write 100. Right pointer moves to 3.
- abs(-4) is larger than abs(3). Write 16. Left pointer moves to -1.
- abs(3) is larger than abs(-1). Write 9.
- abs(-1) is larger than abs(0). Write 1.
- Write 0.

Result: `[0, 1, 9, 16, 100]`.

### Cost

- Time: O(n).
- Memory: O(n) for the answer. Extra working memory is O(1).

## 3. The code

Write this version on the sheet.

### Best solution

```python
def squared_sorted(values: list[int]) -> list[int]:
    squares = [0] * len(values)
    lo = 0
    hi = len(values) - 1
    for pos in range(len(values) - 1, -1, -1):
        if abs(values[lo]) >= abs(values[hi]):
            squares[pos] = values[lo] * values[lo]
            lo += 1
        else:
            squares[pos] = values[hi] * values[hi]
            hi -= 1
    return squares
```

This is the same code as `reference.py`.

## Follow-ups

- The list is not sorted. Then you do have to square and sort, unless another order is promised.
- Return squares in descending order. Write from the front instead of the back.
- The same two-end idea shows up when you merge two sorted lists. The winner is at one of the fronts.

## Close the interview

"The sorted input means the biggest square is at an end. I take the larger end, write it at the back of the answer, and walk inward. That is linear."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
