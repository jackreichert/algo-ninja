# Hints

## 1

There are two choices for each value: it is in the subset, or it is not. A bit mask can list them.

## 2

A walk can do the same thing. Go deeper with the value included, then go deeper without it.

## 3

The subset list is reused. Append a copy when the walk reaches the end. Include a value before you skip it, or the order will not match the examples.
