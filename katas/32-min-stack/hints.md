# Hints

## 1

A list is a stack. The slow part is finding the minimum.

## 2

When you push, the new minimum is the smaller of the new value and the old minimum. Remember that number with the value.

## 3

Pop throws away the top pair, so the previous minimum is still stored on the pair underneath. An empty stack has no minimum to report.
