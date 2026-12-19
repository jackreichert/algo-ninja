# Walkthrough: Unmakeable change

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

The smallest positive integer you cannot produce by summing a subset of the coins. Each coin is used at most once.

### Gotchas

- Forgetting to sort. The "no later coin is smaller" claim is false otherwise.
- Starting `reachable` at 1. You cannot make 1 until you have seen a 1.
- Treating this as kata 78. That problem allows unlimited coins and asks for the fewest coins for one amount. This problem uses each coin once and asks for the first amount you cannot make.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Try every subset, mark the sums you can make, and scan from 1 until you find a hole. That is O(2^n). Fine for a dozen coins. Not the interview answer at `10_000`.

### Insight

Sort the coins ascending.

Suppose you can already make every amount from 1 through `reachable`. A new coin `c` can extend that run when `c <= reachable + 1`.

You can make `c` through `reachable + c` by adding `c` to the amounts you could already make, including 0. Those new amounts overlap or abut the old run, so the new run is 1 through `reachable + c`.

If `c > reachable + 1`, then `reachable + 1` is a hole. No later coin is smaller, because the list is sorted, so nothing fills it.

Start at `reachable = 0`. You can make nothing yet. The first hole is 1 unless the first coin is 1.

### Walk `[1, 2, 5]`

- 1 extends 0. Reachable becomes 1.
- 2 is `<= 2`. Reachable becomes 3.
- 5 is greater than 4. Return 4.

`[1, 1, 1, 1]` extends the run by 1 four times. Reachable is 4. The next amount is 5.

### Cost

- Time: O(n log n) for the sort, then O(n).
- Memory: O(1) extra if the sort is in place, O(n) if it is not. Python's sort uses extra memory. Say that.

## 3. The code

Write this version on the sheet.

### Best solution

```python
def unmakeable_change(coins: list[int]) -> int:
    if any(coin < 1 for coin in coins):
        raise ValueError("coins must be at least 1")
    reachable = 0
    for coin in sorted(coins):
        if coin > reachable + 1:
            return reachable + 1
        reachable += coin
    return reachable + 1
```

This is the same code as `reference.py`.

## Follow-ups

- Unlimited coins. The first unmakeable amount is 1 unless you have a 1. With a 1, you can make everything. The interesting unlimited question is the fewest coins, which is kata 78.
- The number of amounts you cannot make below some limit. Same scan, and count the gap when a coin jumps.
- A coin system where greedy change is optimal, such as standard US denominations. Greedy is safe when the system is canonical. This kata is not that question. Here the coins are an arbitrary multiset.

## Close the interview

"I sort. I track the longest prefix of positive integers I can make. The next coin extends that prefix only when it is at most one past the end. The first coin that jumps leaves the answer behind it."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
