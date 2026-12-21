# Hints

## 1

Each slot needs the first later value that is strictly greater. After the last slot, the scan continues at the first slot and stops when it returns to the slot it started from.

## 2

Keep the indexes that are still waiting so the newest waiting value sits at the end and is the smallest of them. A new value can settle every waiting index it beats, then join the waiters. The wrap means the front of the dial is offered again after the first pass.

## 3

Walk the dial twice with a stack of indexes whose values are still decreasing. When the current value is greater than the value at the top index, pop that index and record the current value. Push an index only on the first pass. Anything still stacked after the second pass is None.
