# Hints

## 1

Comparison is optional when the values are integers in a small span.

## 2

Count each value, shifted so the minimum lands at index 0. Turn the counts into a prefix.

## 3

Walk the input from the right. Each cumulative count is one past the last available slot for that value. Decrement the count first, then use it as the zero-based output index.
