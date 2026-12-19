# Hints

## 1

Recomputing the max of each window is correct and too slow when the windows overlap almost completely.

## 2

Keep indexes in decreasing value. The front is the max of the current window.

## 3

Drop the front when it slides out of the window. Drop the back when the new value is greater or equal, because the new value outlives it.
