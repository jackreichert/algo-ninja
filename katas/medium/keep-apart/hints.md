# Hints

## 1

Record the last index of every letter. A part that contains a letter must reach at least that far.

## 2

Walk forward. Stretch the end of the current part to the last index of each letter you meet. When the walk reaches that end, no open letter remains, so you may cut.

## 3

The move is one greedy pass. Each cut is as early as the last-index rule allows, which is what makes the next part possible.
