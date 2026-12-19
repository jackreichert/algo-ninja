# Walkthrough: Nest pairs

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

Every legal bracket string with exactly `pairs` pairs, openers tried before closers. Zero pairs is one empty string.

### Gotchas

- Generating every string of that length and deleting the illegal ones. The budget forbids that, and the order would not match.
- Allowing a closer when every opener is already closed. The prefix becomes illegal and every extension of it is wasted.
- Forgetting the empty string for zero pairs.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Generate every string of length `2 * pairs` over two characters and keep the ones that match. That is correct, exponential with a larger base, and the kept order is not this order.

### Insight

Build one prefix. An opener is always a candidate until you have used `pairs` of them. A closer is a candidate only while more openers than closers are still open. Trying the opener first fixes the order.

### Walk

`pairs` 2. Open, open, close, close writes `(())`. After `(())` is recorded, the second closer backtracks, the first closer of the inner pair backtracks, and a closer after one opener writes `()`. The second pair fills `()()`. Two strings.

### Cost

- Time: proportional to the number of legal strings, times the length of each.
- Memory: O(pairs) for the recursion, plus the output.

## 3. The code

Write this version on the sheet.

### Best solution

```python
def nest_pairs(pairs: int) -> list[str]:
    if pairs < 0:
        raise ValueError("negative")
    built: list[str] = []

    def walk(opener: int, closer: int, current: str) -> None:
        if opener == pairs and closer == pairs:
            built.append(current)
            return
        if opener < pairs:
            walk(opener + 1, closer, current + "(")
        # A closer is legal only while an opener is still unmatched.
        if closer < opener:
            walk(opener, closer + 1, current + ")")

    walk(0, 0, "")
    return built
```

This is the same code as `reference.py`.

## Follow-ups

- Three bracket types, and a closer must match the most recent opener. The closer choice is no longer a single character.
- Return the count only. You can count without storing the strings.

## Close the interview

"I place an opener whenever one remains, and a closer only while one is unmatched. I try the opener first, so the order is fixed."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
