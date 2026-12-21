# Walkthrough: Balloon burst

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the maximum burst total, with outside walls scoring 1.

### Gotchas

- Bursting left to right uses the original neighbors only for the first balloon. Later products use the wrong neighbors.
- Forgetting the walls of 1 makes a balloon at the end score 0. The contract says the outside scores 1.

## 2. The solutions

### Slow version

Permute the burst order and simulate the row. That is factorial in the length.

### Insight

Fix the last balloon burst between two survivors. Its score is the product of those survivors and itself. The balloons on its left were already cleared for the best left total, and the same on the right. Fill short spans before long ones.

### Walk `[1, 5]`

- Walls make the row `1, 1, 5, 1`.
- The span covering only 5 scores `1 * 5 * 1 = 5`.
- The span covering only the first 1, with 5 still up, scores `1 * 1 * 5 = 5`.
- The full span is best when 5 is last: `5 + 1 * 5 * 1 = 10`.

### Cost

Cubic in the length of the row, and quadratic extra memory.

## 3. The code

```python
def balloon_burst(nums: list[int]) -> int:
    # Sentinels of 1 stand outside the row. The last balloon burst in a span scores the product.
    scores = [1, *nums, 1]
    width = len(scores)
    best = [[0] * width for _ in range(width)]
    for span in range(2, width):
        for left in range(width - span):
            right = left + span
            for burst in range(left + 1, right):
                total = (
                    scores[left] * scores[burst] * scores[right]
                    + best[left][burst]
                    + best[burst][right]
                )
                if total > best[left][right]:
                    best[left][right] = total
    return best[0][width - 1]
```

## Follow-ups

What do you return if a score may be zero, so some products vanish?

How would you also return one burst order that earns the maximum, not only the total?
