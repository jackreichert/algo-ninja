# Interview: Merge sort

Say these lines in order while you fill in `solution.py`. Write the code a line names, then say the next line.

## Open

"I return a new list in ascending order, and I leave the input alone. The recursion builds new lists, so the input is untouched.

I split until each piece has one value. A one-value list is sorted. I merge two sorted lists with two pointers. That merge is linear.

Every input is O(n log n). There is no worse shape. Memory is O(n) for the merged lists, plus O(log n) stack frames."

## Example

"Take `[5, 1, 4, 2]`. I split into `[5, 1]` and `[4, 2]`, then into `[5]`, `[1]`, `[4]`, and `[2]`.

I merge `[5]` and `[1]` into `[1, 5]`. I merge `[4]` and `[2]` into `[2, 4]`. I merge those into `[1, 2, 4, 5]`.

On a tie I take the left head. Earlier equals stay earlier, so the sort is stable."

## While you write

"If the length is under 2, I return a copy and stop.

`mid` is `len // 2`. I sort `values[:mid]` and `values[mid:]`, then merge them.

In the merge I keep an index on each run. While both runs have a head, I append the smaller one. `<=` takes the left head on a tie.

I extend with whatever is left in either run. One of those slices is empty.

I return the merged list."

## Check before you stop

"The base case returns a copy of a one-value list, and a copy of an empty list. I do not merge in place. I do not call `sorted`, `list.sort`, or `heapq`."

## Last line

"I split until each piece has one value, then I merge. During a merge I take the smaller head, and on a tie I take the left head. Every input is O(n log n), and the merge buffer is linear."
