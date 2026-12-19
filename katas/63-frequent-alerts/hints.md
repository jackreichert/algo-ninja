# Hints

## 1

Count first. You rank names, not raw rows.

## 2

Sort by count descending, and by name ascending when counts match. Take k.

## 3

A heap of size k is the same ranking when k is small. Define which row the heap evicts: lower count, or the same count and a larger name.
