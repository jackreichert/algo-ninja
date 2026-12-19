# Hints

## 1

The last value you pushed is the first one that comes off. A list has an end for that.

## 2

`push` writes at the end. `pop` and `top` use that same end. The other end is the bottom.

## 3

`pop` and `top` need a value. An empty stack has none, so they raise. `size` is how many values are still stored.
