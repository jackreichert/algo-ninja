# Interview: Heap sort

Say these lines in order while you fill in `solution.py`. Write the code a line names, then say the next line.

## Open

"I return a new list in ascending order, and I leave the input alone. I copy, then I sort the copy in place.

This is selection of the next maximum, with a heap so each selection is a logarithmic repair. I build a max-heap by sifting down from the last parent. Children of index `i` are `2i + 1` and `2i + 2`, because the root is index 0. After the heap exists, I swap the root to the end and sift the unsorted prefix. The size argument shrinks, so the sorted suffix stays put.

Building the heap is O(n). Each of the n extracts is O(log n). Every input is O(n log n). The heap is in place on the copy. The sort is not stable."

## Example

"Take `[3, 1, 2]`. The only parent is index 0. Its children are 1 and 2. The root 3 is already the largest, so the heap stands.

I swap the root with the last cell. The list is `[2, 1, 3]`. I sift the prefix of length 2. 2 is greater than 1, so it stays. I swap the new root into index 1. The list is `[1, 2, 3]`."

## While you write

"I copy `values` into `ordered`. `last` is the length.

The build loop starts at `last // 2 - 1` and walks down to 0. Each index sifts down inside the full length.

The extract loop starts at `last - 1` and walks down to 1. I swap index 0 with `end`, then sift index 0 with size `end`.

Sift keeps `largest` as the root. The left child is `2 * root + 1`. The right child is the next index.

A child inside the size that is greater than `largest` becomes `largest`.

If `largest` is still the root, I stop. Otherwise I swap and continue from that child."

## Check before you stop

"I sift down during the build, from the last parent. I do not use the 1-indexed child formulas. The sorted suffix is outside `size`. I do not call `sorted`, `list.sort`, or `heapq`."

## Last line

"I build a max-heap in the array, parent before children from the bottom. I then swap the root to the end and sift the prefix down. Children of i are 2i + 1 and 2i + 2."
