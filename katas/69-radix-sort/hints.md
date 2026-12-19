# Hints

## 1

A wide integer range makes a single counting array too big. One digit has only ten buckets.

## 2

Start at the ones place. Stably counting-sort by that digit.

## 3

Move the place by ten. Stop after the largest value has been included. Keep the pass stable.
