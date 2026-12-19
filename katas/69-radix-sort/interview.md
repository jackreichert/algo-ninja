# Interview: Radix sort

Say these lines in order while you fill in `solution.py`. Write the code a line names, then say the next line.

## Open

"I return a new list in ascending order, and I leave the input alone. The contract is non-negative integers. A negative raises `ValueError`. An empty list returns an empty list.

Counting the whole value needs a huge array when the numbers are wide. I sort one digit at a time and keep each count array at length 10. I start at the ones place. Each pass is a stable counting sort on that digit. I then multiply the place by 10. I stop when the place passes the largest value.

Time is O(d times (n + 10)), where d is the number of digits. Memory is O(n) for each pass. The sort is stable because each digit pass is stable."

## Example

"Take `[32, 5, 41]`. Ones digits are 2, 5, and 1. A stable pass produces `[41, 32, 5]`. Tens digits are 4, 3, and 0. A stable pass produces `[5, 32, 41]`.

5 is treated as 05. Its tens digit is 0, so it comes first."

## While you write

"I reject a negative, then return an empty list for empty input.

I copy the values. `place` starts at 1. `peak` is the maximum.

While `place` is at most `peak`, I replace the list with a counting sort on that digit, then set `place` to `place * 10`.

The digit is `(value // place) % 10`.

I count into a list of 10 zeros, then fold those counts into prefix sums.

I allocate the output, walk the input from the right, decrement that digit's prefix, and write the value there.

I return the list after the last place."

## Check before you stop

"An unstable digit pass would scramble the order an earlier digit already decided. I start at the ones place, not the highest digit. I do not call `sorted`, `list.sort`, or `heapq`."

## Last line

"I counting-sort by the ones digit, then the tens digit, and so on. Each pass is stable. I stop when the place passes the largest value. Negatives are outside this contract."
