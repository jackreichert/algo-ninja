# Hints

## 1

Amount 0 starts at one way. Every larger amount starts at zero until a coin reaches it.

## 2

If you loop amounts on the outside and coins on the inside, `1` then `2` and `2` then `1` both get counted.

## 3

The move is an unbounded combination row. For each coin, walk the amounts upward and add the ways to make `amount - coin`.
