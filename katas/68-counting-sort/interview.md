# Interview: Counting sort

Say these lines in order while you fill in `solution.py`. Write the code a line names, then say the next line.

## Open

"I return a new list in ascending order, and I leave the input alone.

A comparison sort is O(n log n). These are integers, so I can count them. I shift by the minimum so a negative value still has an index. A prefix of the counts says how many values are less than or equal to a number. I walk the input from the right and drop each value into that slot. Walking from the right keeps earlier equals on the left, so the sort is stable.

Time is O(n + span). Memory is O(n + span). If the span dwarfs n, the count array is the cost, and I would say so."

## Example

"Take `[4, 1, 3, 1]`. The minimum is 1 and the maximum is 4. Counts for 1, 2, 3, 4 are 2, 0, 1, 1. The prefix sums are 2, 2, 3, 4.

From the right, the second 1 goes to index 1, 3 goes to index 2, the first 1 goes to index 0, and 4 goes to index 3. The list is `[1, 1, 3, 4]`. The two 1s kept their original order."

## While you write

"An empty list returns an empty list.

`low` is the minimum and `high` is the maximum. `counts` has length `high - low + 1`.

I add one at `value - low` for each input value.

I fold the counts into prefix sums, left to right, starting at index 1.

`ordered` is a list of the same length as the input.

I walk `reversed(values)`. I turn the value into a slot, decrement that prefix, and write the value at the new prefix index.

I return `ordered`."

## Check before you stop

"I subtract `low` before I index. I place from the right. A left-to-right placement would still order the numbers and would reverse equals. I do not call `sorted`, `list.sort`, or `heapq`."

## Last line

"I count each integer in a span that starts at the minimum. I turn the counts into prefix sums, then I place each input value from right to left. That is O(n + span) and it keeps equal values in order."
