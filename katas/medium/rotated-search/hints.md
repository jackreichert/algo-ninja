# Hints

## 1

A linear scan works. The list is almost sorted, so halve it.

## 2

At the midpoint, one of the two halves is still fully sorted. Decide which.

## 3

If the target sits inside the sorted half, discard the other half. Distinct values keep that choice honest.
