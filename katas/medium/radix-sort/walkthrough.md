# Walkthrough: Radix sort

Open this when you have a solution, or when you want the lesson.

![Radix sort](sort.gif)

Numbers fall into digit buckets, starting at the ones place. The place labels are in Chinese. [GnolizX, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:%E5%9F%BA%E6%95%B0%E6%8E%92%E5%BA%8F.gif), CC BY-SA 4.0.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

Sort non-negative integers one digit at a time, from the ones place toward the highest place. Each pass is a stable counting sort on that digit.

### Gotchas

- An unstable digit pass. Later digits then scramble the order decided by earlier digits.
- Starting at the highest digit with this same loop. That is a different algorithm.
- Forgetting that 5 and 05 share a leading zero. The ones pass still has to place 5.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Counting sort on the whole value needs a huge array when the numbers are wide. Sorting one digit at a time keeps each count array at length 10.

### Insight

Take the digit `(value // place) % 10`. Counting-sort by that digit, stably, then multiply the place by 10. Stop when the place passes the largest value.

### Walk `[32, 5, 41]`

Ones digits are 2, 5, and 1. A stable pass produces `[41, 32, 5]`.

Tens digits are 4, 3, and 0. A stable pass produces `[5, 32, 41]`.

5 is treated as 05. Its tens digit is 0, so it comes first.

### Cost

- Time: O(d (n + 10)).
- Memory: O(n) for each pass.

## 3. The code

Write this version on the sheet.

### Best solution

```python
def radix_sort(values: list[int]) -> list[int]:
    if any(value < 0 for value in values):
        raise ValueError("values must be non-negative")
    if not values:
        return []
    ordered = list(values)
    place = 1
    peak = max(ordered)
    while place <= peak:
        ordered = _count_digit(ordered, place)
        place *= 10
    return ordered


def _count_digit(values: list[int], place: int) -> list[int]:
    counts = [0] * 10
    for value in values:
        counts[(value // place) % 10] += 1
    for index in range(1, 10):
        counts[index] += counts[index - 1]
    ordered = [0] * len(values)
    # Fill from the right so an earlier digit's order survives.
    for value in reversed(values):
        digit = (value // place) % 10
        counts[digit] -= 1
        ordered[counts[digit]] = value
    return ordered
```

This is the same code as `reference.py`.

## Follow-ups

- Base 256 instead of base 10. The count array grows, and the number of passes shrinks.
- Most-significant digit radix sort recurses on each digit bucket.
- Negative integers need a separate pass, or a bias that shifts them into the non-negative range.

## Close the interview

"I counting-sort by the ones digit, then the tens digit, and so on. Each pass is stable. I stop when the place passes the largest value. Negatives are outside this contract."

`interview.md` is this solution as speech. Say it while you write the sheet.

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
