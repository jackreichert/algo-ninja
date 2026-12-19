# Hints

## 1

Each pass walks neighbors. A swap fixes one inverted pair.

## 2

The largest value of the unsorted prefix lands at the end of the pass. Shrink the pass.

## 3

If a pass swaps nothing, the list is sorted. Swap only when the left value is greater, so equals stay put.
