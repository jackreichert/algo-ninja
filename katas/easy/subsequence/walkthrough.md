# Walkthrough: Subsequence

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

Do the sequence values show up in `values`, in the same order, allowing gaps?

### Gotchas

- Requiring the values to be adjacent. That is a slice, not a subsequence.
- Restarting the sequence after a partial match. This problem wants one pass through the sequence, not the longest match.
- Forgetting the empty sequence. Zero wanted items are already found.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Try every increasing set of indexes. That is exponential. One pointer on the sequence is enough.

### Insight

Walk `values` once. Keep an index into `sequence`. When the current value matches the value you still need, advance that index. When the index reaches the end of the sequence, you are done.

Order falls out of the single left-to-right scan. Gaps fall out of ignoring values that are not the next wanted one.

### Walk `[5, 1, 22, 25, 6, -1, 8, 10]` and `[1, 6, -1, 10]`

- 5 is not 1. Skip.
- 1 matches. Need 6.
- 22 and 25 are not 6. Skip.
- 6 matches. Need -1.
- -1 matches. Need 10.
- 8 is not 10. 10 matches. The sequence is present.

`[1, 6, 10, -1]` fails because -1 appears before 10, and the scan cannot go back.

### Cost

- Time: O(n), where n is `len(values)`.
- Memory: O(1).

## 3. The code

Write this version on the sheet.

### Best solution

```python
def contains_subsequence(values: list[int], sequence: list[int]) -> bool:
    wanted = 0
    for value in values:
        if wanted < len(sequence) and value == sequence[wanted]:
            wanted += 1
    return wanted == len(sequence)
```

This is the same code as `reference.py`.

## Follow-ups

- Contiguous slice. Slide a window of `len(sequence)`.
- Is one string a subsequence of another? Same scan, on characters.
- Shortest window in `values` that covers `sequence` as a subsequence. Still two pointers, and you remember the best span.

## Close the interview

"One pointer into the sequence. I walk the list once and advance only on the next needed value. If I finish the sequence, it is present. I never look backward."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
