# Hints

## 1

You do not have to walk a pointer. The random neighbor is the number already stored in the pair.

## 2

Copying the outer list and keeping the inner lists means a write to `nodes[i][0]` shows up in the copy.

## 3

Build a new outer list and a new two-slot list for every node. Copy the value and the index into that new pair.
