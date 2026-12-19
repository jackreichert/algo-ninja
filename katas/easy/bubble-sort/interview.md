# Interview: Bubble sort

Say these lines in order while you fill in `solution.py`. Write the code a line names, then say the next line.

## Open

"I return a new list in ascending order, and I leave the input alone. I copy first.

The direct version repeats neighbor passes until the list is ordered. That is O(n squared) comparisons.

One pass bubbles the largest value to the end, so the next pass can ignore that cell. If a pass swaps nothing, the list is finished and I stop. A sorted list is then one pass, O(n). The worst case stays O(n squared). Memory is the copy. The swaps are in place on that copy."

## Example

"Take `[5, 1, 4, 2]`. The first pass swaps 5 with 1, then 5 with 4, then 5 with 2. The list is `[1, 4, 2, 5]`. The second pass swaps 4 with 2. The list is `[1, 2, 4, 5]`. The third pass swaps nothing and stops.

I swap only when the left value is greater, so equal values keep their order."

## While you write

"I copy `values` into `ordered`.

The outer index is the end of the unsorted prefix. It starts at the last index and walks down to 1.

Each pass starts with `swapped` false.

The inner loop compares `index` and `index + 1`, and it stops before `end`.

When the left value is greater, I swap the pair and set `swapped`.

After the pass, a false `swapped` means I break.

I return the copy."

## Check before you stop

"An empty list and a one-element list never enter the outer loop. I compare with `>`, so the sort is stable. I do not call `sorted`, `list.sort`, or `heapq`."

## Last line

"I swap neighbors when the left one is greater. Each pass places the next largest value. I stop when a pass swaps nothing."
