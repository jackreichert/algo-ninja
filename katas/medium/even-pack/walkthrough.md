# Walkthrough: Even pack

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

Whether the weights split into two groups of equal sum. Each weight is used at most once. An odd total is an immediate no.

### Gotchas

- Reusing a weight inside one group. That is the coin problem, and it answers a different question.
- Updating the set while iterating it, so one weight is added twice in one pass.
- Forgetting that zero weights do not change the sums, and an empty list is a yes.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Try every subset and compare its sum to half the total. That is correct and exponential.

### Insight

One group must sum to half the total. A set of reachable sums starts at 0. Each weight adds itself to every sum reached before that weight, and not beyond the target.

### Walk

`[1, 2, 3]`. Half is 3. After 1 the sums are `{0, 1}`. After 2 they are `{0, 1, 2, 3}`. The target is already there. `[1, 2, 5]` totals 8, half 4. The sums never include 4.

### Cost

- Time: O(n * total).
- Memory: O(total) for the set of sums. A boolean array of that length is the same idea.

## 3. The code

Write this version on the sheet.

### Best solution

```python
def even_pack(weights: list[int]) -> bool:
    if any(weight < 0 for weight in weights):
        raise ValueError("negative")
    total = sum(weights)
    if total % 2 == 1:
        return False
    target = total // 2
    possible = {0}
    for weight in weights:
        # Add this weight onto sums that do not yet include it. A new set keeps the reuse out.
        possible |= {item + weight for item in possible if item + weight <= target}
    return target in possible
```

This is the same code as `reference.py`.

## Follow-ups

- Return one group, not only the decision. Remember which weight last reached each sum.
- The two groups must have the same count as well as the same sum. The state gains a second dimension.

## Close the interview

"Half the total is the target. I add each weight once, onto the sums I could already make, and I ask whether the target shows up."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
