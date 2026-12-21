# Hints

## 1

A row of ones is a histogram whose bars are 1. A zero resets that column's bar to 0.

## 2

As you step down, a one adds 1 to the bar that was already standing. Then ask bar span for the largest rectangle in that histogram.

## 3

The move is one histogram per row, solved with the increasing stack from bar span. Keep the best area across the rows.
