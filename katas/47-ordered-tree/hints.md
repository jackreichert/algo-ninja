# Hints

## 1

A check against the parent misses an ancestor. Carry the range the node is allowed to sit in.

## 2

The left child lowers the high end of the range to this value. The right child raises the low end to this value.

## 3

Reject a value that touches either end of the range. An empty tree is ordered.
