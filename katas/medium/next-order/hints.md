# Hints

## 1

Scan from the right until a value is smaller than the one after it. That index is the pivot.

## 2

If the scan falls off the left end, the list is the last permutation. Reverse the copy.

## 3

Swap the pivot with the rightmost value that is still larger than it, then reverse the suffix so the tail is ascending.
