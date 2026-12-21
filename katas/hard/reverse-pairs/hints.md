# Hints

## 1

Pairs inside the left half and pairs inside the right half can be counted by sorting those halves first.

## 2

While both halves are sorted, a left value that beats `2 * right[j]` also beats every earlier right value.

## 3

Merge-sort a copy. Before merging two halves, walk the left half and advance a pointer on the right half while `left > 2 * right`. Add how far that pointer moved.
