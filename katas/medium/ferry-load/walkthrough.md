# Walkthrough: Ferry load

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

Find the smallest ferry capacity that ships the packages in order within the day limit. A day takes a contiguous prefix of what remains.

### Gotchas

- Starting the search at 1. A package cannot be split, so anything below the heaviest package fails.
- Reordering the packages. The prompt keeps the given order.
- Moving the wrong half. When the middle capacity works, the answer is that capacity or smaller. When it fails, the answer is larger.
- An off-by-one on the pack. The next package opens a new day when the current load would pass the capacity.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Try every capacity from the heaviest package up to the sum. Return the first one that packs into the allowed days. That is correct. The scan is linear in the sum, which can be far larger than the number of packages.

### Insight

If a capacity works, every larger one works. If it fails, every smaller one fails. Keep a low end at the heaviest package and a high end at the sum. Test the middle. Keep the low half when the middle works, including the middle. Keep the high half, above the middle, when it fails.

### Walk `[1, 2, 3, 4, 5]` in 3 days

The range starts at 5 and 15. The middle 10 packs in two days, so the high end becomes 10. The middle 7 packs in three days. The middle 6 packs as `1+2+3`, `4`, `5`. The middle 5 needs four days, so the low end becomes 6. The range meets at 6.

### Cost

- Time: O(n log s), where s is the sum of the weights. Each test scans the packages once.
- Memory: O(1) beyond the input.

## 3. The code

Write the best version on the sheet. The lesser version is here because an interview still asks to see it.

### Best solution

```python
def ferry_load(weights: list[int], days: int) -> int:
    if not weights or days < 1 or days > len(weights) or any(weight < 1 for weight in weights):
        raise ValueError("weights must be positive and days must fit the packages")

    def can_ship(capacity: int) -> bool:
        used = 1
        load = 0
        for weight in weights:
            if weight > capacity:
                return False
            # A day that weighs exactly the capacity still fits.
            if load + weight > capacity:
                used += 1
                load = 0
            load += weight
        return used <= days

    lo = max(weights)
    hi = sum(weights)
    while lo < hi:
        mid = (lo + hi) // 2
        if can_ship(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo
```

This is the same code as `reference.py`.

### A lesser solution

The tests call `ferry_load`. This version tries every capacity. Same pack check, more tests.

```python
def ferry_load_slow(weights, days):
    def can_ship(capacity):
        used = 1
        load = 0
        for weight in weights:
            if weight > capacity:
                return False
            # A day that weighs exactly the capacity still fits.
            if load + weight > capacity:
                used += 1
                load = 0
            load += weight
        return used <= days

    for capacity in range(max(weights), sum(weights) + 1):
        if can_ship(capacity):
            return capacity
    raise ValueError("no capacity")
```

## Follow-ups

- Return the day each package leaves, not only the capacity.
- Packages may be reordered. The heaviest packages need a different pack.
- A package may be split across days. The capacity is then the ceiling of the sum divided by the days.

## Close the interview

"The capacity sits between the heaviest package and the sum. I test the middle. A success keeps the low half, and a failure keeps the high half."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
