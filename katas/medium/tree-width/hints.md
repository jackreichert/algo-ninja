# Hints

## 1

At each node, the longest bend through that node is the left depth plus the right depth, in edges.

## 2

The depth you return upward is one more than the deeper child. A missing child has depth 0.

## 3

The move is one depth walk that also records the best left-plus-right sum. The answer is that best sum, not the depth of the root.
