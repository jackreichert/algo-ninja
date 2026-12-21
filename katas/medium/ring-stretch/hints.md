# Hints

## 1

Compute the best slice as if the list did not wrap. That answer is always a candidate.

## 2

A wrap drops one contiguous middle. The dropped middle is the weakest nonempty slice, and it cannot be the whole list.

## 3

Use Kadane twice: once for the strongest slice and once for the weakest. If the weakest slice is the whole list, the wrap is illegal. Return the strongest slice. That slice is a single value only when every value is negative.
