# Walkthrough: Fewest coins

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

The fewest coins that sum to an amount, with unlimited use of each denomination. Impossible amounts have no answer.

### Gotchas

- Taking the largest coin first and stopping. Name a counterexample before you code.
- With coins in the outer loop, scanning amounts downward lets each entry contribute only once.
- Using 0 as the sentinel for impossible. Zero already means "no coins needed."
- Forgetting `amount == 0`.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Try every count. Recursion with a cache also works: the answer for `amount` is one plus the best answer among `amount - coin`. Without the cache that tree is exponential. Greedy, taking the largest coin that fits, is a third idea, and it is wrong for this coin set.

### Insight

Let `best[value]` be the fewest coins that make `value`.

`best[0]` is 0. Every other cell starts as impossible.

For each coin, and for every value that coin can reach, you may add one coin to a way of making `value - coin`:

`best[value] = min(best[value], best[value - coin] + 1)`

Walk values upward so a coin can be used more than once. If you walked downward, each coin would be used at most once. That is a different problem.

If the final cell is still impossible, return `None`.

### Compare 10 and 11 with coins 1, 5 and 6

For 10, greedy takes 6 and then four 1s. The table already found 5 + 5 before it considered 6, so it keeps the better count of two.

For 11, greedy takes 6 and then 5. This time it matches the optimum. One successful example cannot establish that a rule always works.

Repeated denominations repeat an update that already allowed unlimited copies. They cannot improve the result, so we can process the input directly without sorting or building a set.

### Cost

- Time: O((amount + 1) × (len(coins) + 1)), including validation and initialization.
- Memory: O(amount).

## 3. The code

Write this version on the sheet.

### Best solution

```python
def fewest_coins(amount: int, coins: list[int]) -> int | None:
    if amount < 0 or any(coin < 1 for coin in coins):
        raise ValueError("amount and coins must be non-negative, coins at least 1")
    impossible = amount + 1
    best = [0] + [impossible] * amount
    for coin in coins:
        # Walking upward lets the same coin be used again.
        for value in range(coin, amount + 1):
            best[value] = min(best[value], best[value - coin] + 1)
    if best[amount] == impossible:
        return None
    return best[amount]
```

This is the same code as `reference.py`.

## Follow-ups

- How many combinations make the amount, order ignored? Same table, but add ways instead of taking a min. Kata-shaped: one dimension, coins in the outer loop.
- How many permutations, order matters? Put the amount loop outside.
- Return the coins, not the count. Store the previous coin next to `best[value]` and walk backward.

## Close the interview

"Greedy fails, so I fill a table. `best[value]` is the fewest coins that make that value. Each coin updates every larger value from the ways I already know. Unlimited coins means I walk the values upward."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
