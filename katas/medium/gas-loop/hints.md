# Hints

## 1

If the total fuel collected is less than the total fuel spent, return `-1`. No start can invent the missing fuel.

## 2

Walk once with a running tank. When the tank goes negative, every index since the previous candidate has failed. The next candidate is the following station, and the tank resets.

## 3

The move is one greedy pass. The candidate that remains after the last reset is the start, provided the totals allow a loop.
