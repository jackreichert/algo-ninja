# Interview: Quick sort

Say these lines in order while you fill in `solution.py`. Write the code a line names, then say the next line.

## Open

"I return a new list in ascending order, and I leave the input alone. I copy, then I sort the copy in place.

I partition around the last value in the window. Values smaller than the pivot swap toward a store index. The pivot then swaps into that boundary and is home. I sort the two strict sides.

Average time is O(n log n). With this fixed end pivot, a sorted list and a reverse-sorted list make every partition lopsided, so the worst case is O(n squared). I name that before I call the version done. I recurse only on the smaller side, so stack depth stays O(log n) even when time is quadratic. Partition swaps do not keep equal values in order, so this version is not stable."

## Example

"Take `[5, 1, 4, 2]`. The pivot is 2. 1 is the only smaller value, so it swaps into index 0. The list is `[1, 5, 4, 2]`. The pivot swaps into index 1. The list is `[1, 2, 4, 5]`. The left side is `[1]`. The right side is `[4, 5]`, and its own partition is already ordered."

## While you write

"I copy `values` and call the helper on the full range, from 0 through the last index.

If `lo >= hi`, the window is empty or one cell, and I return.

Partition reads the pivot at `hi`. `store` starts at `lo`.

I scan from `lo` up to, and not including, `hi`. A value smaller than the pivot swaps with `store`, and `store` moves right.

I swap the pivot into `store` and return `store`.

I recurse on the smaller side and loop over the larger one. The pivot's own index is finished."

## Check before you stop

"I do not recurse onto the pivot. Equals stay on the right of the store until the pivot lands, and their relative order can change. I do not call `sorted`, `list.sort`, or `heapq`."

## Last line

"I copy the list, then partition around the last value. Smaller values swap to the left, the pivot lands on the boundary, and I sort each side. I name the sorted-input worst case before I call this version done."
