# Hints

## 1

Sort a copy from large to small and pick index k minus one. That is the baseline.

## 2

You only need the k largest values. A heap of that size can forget the rest.

## 3

Use a min-heap. The top is the smallest of the values you kept. If a new value joins and the heap is too big, throw that top away. The top at the end is the answer.
