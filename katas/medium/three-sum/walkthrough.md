# Walkthrough: Three sum

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

Which groups of three values sum to zero, with each distinct group listed once?

### Gotchas

- Changing the input list. Sort a copy.
- Recording a triplet, then moving only one pointer. Both ends must move, or the same triplet is recorded again.
- Skipping duplicates only on the first value. The left and right ends need the same skip.
- Using a set of values as the duplicate key. `[-1, -1, 2]` needs two copies of `-1`.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Three nested loops try every index triple. That is O(n^3), and you still have to sort each triple so duplicates collapse.

### Insight

Sort a copy. Fix the first value. The other two sit in the sorted suffix, so move the left end up when the sum is short and the right end down when the sum is long. Skip a value that equals the one you just used at that same end.

### Walk `[-1, 0, 1, 2, -1, -4]`

Sort to `[-4, -1, -1, 0, 1, 2]`.

- `-4` plus any pair in the suffix is still negative. No triplet.
- Fix `-1`. The ends `-1` and `2` sum with it to zero. Record `[-1, -1, 2]`.
- The next unused ends are `0` and `1`. They also sum to zero. Record `[-1, 0, 1]`.
- The next `-1` was already used as a first value. Skip it.
- `0` plus the remaining positive pair is too large.

`[-2, 0, 0, 2, 2]` records `[-2, 0, 2]` once. The extra zeros and twos are skipped after the match.

### Cost

- Time: O(n^2) after an O(n log n) sort.
- Memory: O(n) for the sorted copy, plus the answer.

## 3. The code

Write this version on the sheet.

### Best solution

```python
def three_sum(values: list[int]) -> list[list[int]]:
    ordered = sorted(values)
    found: list[list[int]] = []
    for index, value in enumerate(ordered):
        if index and value == ordered[index - 1]:
            continue
        lo, hi = index + 1, len(ordered) - 1
        while lo < hi:
            total = value + ordered[lo] + ordered[hi]
            if total == 0:
                found.append([value, ordered[lo], ordered[hi]])
                lo += 1
                hi -= 1
                while lo < hi and ordered[lo] == ordered[lo - 1]:
                    lo += 1
                while lo < hi and ordered[hi] == ordered[hi + 1]:
                    hi -= 1
            elif total < 0:
                lo += 1
            else:
                hi -= 1
    return found
```

This is the same code as `reference.py`.

## Follow-ups

- Four values that sum to zero. The same scan, one level deeper, and the cost jumps.
- The triplet whose sum is closest to a target, instead of exactly zero.
- Count the triplets. You can skip a run of equal ends in one step instead of walking them.

## Close the interview

"I sort a copy, fix one value, and scan the suffix from both ends. After each hit I skip equal values on all three positions, so each triplet is recorded once."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
