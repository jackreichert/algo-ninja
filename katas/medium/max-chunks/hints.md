# Hints

## 1

Sorting a chunk only fixes the list when every value in the chunk belongs inside that chunk.

## 2

Because the values are `0 .. n-1`, the values in a prefix of length `i + 1` belong in that prefix exactly when their maximum is `i`.

## 3

Walk left to right. Track the max. Each time the max equals the index, close one more chunk.
