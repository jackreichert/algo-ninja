# Hints

## 1

A max-heap stores the largest value at the root. An array can hold that heap.

## 2

Sift a parent down when a child is larger. Build from the last parent back to the root.

## 3

Swap the root to the current end, shrink the heap, and sift the new root. Repeat until one value remains.
