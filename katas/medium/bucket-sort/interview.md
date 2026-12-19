# Interview: Bucket sort

Say these lines in order while you fill in `solution.py`. Write the code a line names, then say the next line.

## Open

"I return a new list in ascending order, and I leave the input alone. The contract is non-negative integers. A negative raises `ValueError`. An empty list returns an empty list.

I scatter into `n` buckets, insertion-sort each bucket, and concatenate from the low bucket to the high bucket. Dropping everything into one list and insertion-sorting it is correct, and it ignores the scatter.

The index is `value * n // (peak + 1)`. That stays inside the bucket list for a value from 0 through the peak. If the peak is 0, every value is 0, and I return a copy of that many zeros. Dividing by the peak alone would divide by zero.

Insertion sort shifts only on a strictly greater value, so equals inside a bucket keep their order. Evenly spread integers are close to linear. One crowded bucket falls back to insertion sort's O(n squared). Memory is O(n) for the buckets and the copy inside each insertion."

## Example

"Take `[8, 1, 4, 9, 2]`. n is 5 and the peak is 9, so the divisor is 10. The indexes are 4, 0, 2, 4, and 1.

The buckets hold `[1]`, `[2]`, `[4]`, nothing, and `[8, 9]`. Concatenating them yields `[1, 2, 4, 8, 9]`."

## While you write

"I reject a negative. Empty input returns an empty list.

`peak` is the maximum. If it is 0, I return a list of zeros with the same length.

I make `n` empty buckets. `span` is `peak + 1`.

Each value appends to bucket `value * n // span`.

I insertion-sort each bucket and extend one result list with that bucket, from bucket 0 upward.

Inside insertion sort I copy the bucket, then shift a prefix value right only when it is greater than the current value. I write the current value into the hole.

I return the joined list."

## Check before you stop

"The index formula cannot return `n`. Equals share a bucket and stay in arrival order. The all-zero list never divides by zero. I do not call `sorted`, `list.sort`, or `heapq`."

## Last line

"I map each non-negative value into a bucket with value times n divided by one past the peak. I insertion-sort each bucket and concatenate them from small to large."
