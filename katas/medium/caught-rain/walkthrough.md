# Walkthrough: Caught rain

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

Units of water caught above the bars. A rising slope catches nothing. Negative heights are rejected.

### Gotchas

- Adding the bounding height without subtracting the bar.
- Counting water inside the bars as well as above them.
- Moving the taller end. Its bound is not finished while the other end is shorter.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

For each index, scan left for a max and right for a max. That is correct and quadratic.

### Insight

Whichever end is shorter, the water on that side cannot exceed that end, because the opposite end is at least as tall. Record a running max on the side you move, and add the gap above the bar.

### Walk

`[2, 0, 1, 0, 3]`. The left end is shorter. Its max becomes 2, and the bar is 2, so no water. The next bar is 0 under a max of 2, so two units. The bar of 1 holds one. The next 0 holds two. Five units.

### Cost

- Time: O(n).
- Memory: O(1) extra.

## 3. The code

Write this version on the sheet.

### Best solution

```python
def caught_rain(heights: list[int]) -> int:
    if any(height < 0 for height in heights):
        raise ValueError("negative height")
    left = 0
    right = len(heights) - 1
    left_max = 0
    right_max = 0
    water = 0
    while left < right:
        # The smaller bounding wall is the one that decides the water on this side.
        if heights[left] <= heights[right]:
            left_max = max(left_max, heights[left])
            water += left_max - heights[left]
            left += 1
        else:
            right_max = max(right_max, heights[right])
            water += right_max - heights[right]
            right -= 1
    return water
```

This is the same code as `reference.py`.

## Follow-ups

- The bars can have holes of width greater than one, which this already counts. Now return the water per index, not the total.
- A stack of bars in decreasing height computes one basin when a taller bar arrives. Say what you pop.

## Close the interview

"I walk inward from the shorter end. That end is a finished bound, so the water is the gap between its running max and the bar I leave."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
