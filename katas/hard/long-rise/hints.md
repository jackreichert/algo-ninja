# Hints

## 1

You are not looking for a solid run of indexes. A later larger value can attach to an earlier smaller one and skip what sits between them.

## 2

Keep the smallest tail of every subsequence length you have built. A new value replaces the first tail it can extend, or it starts a longer length.

## 3

The move is patience sorting. Binary-search the tails. The length of that list is the answer, which is the `n log n` row rather than the square scan.
