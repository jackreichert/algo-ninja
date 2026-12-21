# Hints

## 1

A sell on day `i` wants the cheapest day strictly before it. You do not need every earlier day, only the cheapest one so far.

## 2

If today's price is a new low, later sells should use it. The profit so far stays.

## 3

The move is one pass that remembers the lowest price to the left and the best `price - low` seen so far. Never let that best go below 0.
