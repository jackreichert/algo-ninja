# Hints

## 1

For each index, the best length of a run ending there is one more than the best shorter value before it.

## 2

That square scan can be replaced by the smallest tail of every run length seen so far.

## 3

A new value replaces the first tail that is greater or equal. It extends the list only when it beats every tail.
