# Hints

## 1

A list stores the heap. Index 0 is the smallest value. The children of index i are 2i + 1 and 2i + 2.

## 2

Push appends the value, then swaps it with its parent while it is smaller. The parent of index i is (i - 1) // 2.

## 3

Pop keeps the root, moves the last value into that hole, and swaps it with its smaller child until the order holds. An empty heap has nothing to pop or peek.
