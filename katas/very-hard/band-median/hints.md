# Hints

## 1

Keep the smaller half of the window in one heap and the larger half in another. The median is the top of the smaller half.

## 2

The smaller half may hold one more value than the larger half, because `k` is odd.

## 3

The move is two heaps with lazy deletion. Add the new value, drop the value that left the window, and rebalance. Do not remove a buried value until it reaches the top.
