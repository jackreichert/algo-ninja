# Interview: Selection sort

Say these lines in order while you fill in `solution.py`. Write the code a line names, then say the next line.

## Open

"I return a new list in ascending order, and I leave the input alone. I copy first.

For each slot I scan the rest of the list and swap the minimum into that slot. The prefix grows by one each time.

The scan always walks the suffix. The number of comparisons is O(n squared) on every input, including a sorted one. Memory is the copy. The swaps are in place on that copy. This version does few writes: one swap per slot."

## Example

"Take `[5, 1, 4, 2]`. Slot 0 finds 1 at index 1 and swaps. The list is `[1, 5, 4, 2]`. Slot 1 finds 2 and swaps. The list is `[1, 2, 4, 5]`. Slot 2 finds 4 already home. The last value is 5.

I use a strict `<` when I look for the minimum. A later equal value stays where it is. If I swapped equals, the sort would lose the original order, so I do not call this version stable."

## While you write

"I copy `values` into `ordered`.

`start` walks every index. `smallest` begins as `start`.

The inner loop starts at `start + 1`. A smaller value replaces `smallest`.

I swap `start` with `smallest`. When they are the same index, the swap changes nothing.

I return the copy."

## Check before you stop

"There is no data-dependent early exit. The inner scan still walks the suffix. The last slot has an empty inner loop. I do not call `sorted`, `list.sort`, or `heapq`."

## Last line

"I grow a sorted prefix. Each step I scan the suffix for its minimum and swap that value into the next open slot. The scan is always quadratic."
