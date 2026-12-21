# Hints

## 1

Sort a copy of the coins. Build each combination in nondecreasing order so the order of picks cannot invent a duplicate.

## 2

At each step, try the coin at the current index or a later one. Pass the same index forward when the coin may be reused. Pass the next index when you move on.

## 3

The move is backtracking over a sorted coin list. Record a copy when the remainder hits 0. Stop a coin once it is larger than the remainder.
