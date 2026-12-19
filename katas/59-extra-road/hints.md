# Hints

## 1

A road is extra when its two towns are already in the same group.

## 2

Union-find answers that question. Keep a parent for each town. Kata 58 is the full structure, and a small version is enough here.

## 3

Add the roads in the given order. Save the first road whose endpoints are already connected. Keep checking the remaining roads for invalid endpoints or a second cycle before returning a copy.
