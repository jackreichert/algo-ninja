# Interview: Insertion sort

Say these lines in order while you fill in `solution.py`. Write the code a line names, then say the next line.

## Open

"I return a new list in ascending order, and I leave the input alone. I copy first.

The prefix before the current index is sorted. I take the next value and shift greater prefix values one step right until the hole is its home.

A sorted list shifts nothing, so that case is O(n). A reverse-sorted list shifts every pair, so the worst case is O(n squared). Memory is the copy. The shifts are in place on that copy."

## Example

"Take `[5, 1, 4, 2]`. 1 slides in front of 5. The list is `[1, 5, 4, 2]`. 4 slides in front of 5. The list is `[1, 4, 5, 2]`. 2 slides until it sits after 1. The list is `[1, 2, 4, 5]`.

On `[2, 2, 1]`, the second 2 does not pass the first 2, because I shift only on a strictly greater value. Then 1 slides in front of both. Equals keep their order, so this sort is stable."

## While you write

"I copy `values` into `ordered`.

The outer index starts at 1. The value at 0 is already a sorted prefix.

I save `ordered[index]` as `current`. `hole` starts at `index - 1`.

While `hole` is in range and `ordered[hole]` is greater than `current`, I copy that value one step right and move `hole` left.

I write `current` into `hole + 1`.

I return the copy."

## Check before you stop

"The comparison is `>`, not `>=`. An equal neighbor stays put. An empty list and a one-element list skip the loop. I do not call `sorted`, `list.sort`, or `heapq`."

## Last line

"The prefix is sorted. I take the next value and shift greater prefix values one step right until the hole is in place. I shift only on a strictly greater value, so equals stay in order."
