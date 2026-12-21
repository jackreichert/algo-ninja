# Hints

## 1

Let P be the values with a plus and N the values with a minus. P minus N is the target, and P plus N is the total.

## 2

Adding those two facts, twice P is `total + target`. If that sum is odd, P is not an integer and the answer is 0.

## 3

The move is a subset count. Count the ways to pick a group that sums to `(total + target) / 2`, using each value at most once.
