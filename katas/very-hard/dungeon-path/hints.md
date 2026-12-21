# Hints

## 1

At the exit, the health you need before adding that cell is enough to leave you at 1 afterward.

## 2

On any earlier cell, you will next step into the cheaper of the right neighbor and the down neighbor. Subtract the cell, then raise the requirement to 1 if the subtraction fell below 1.

## 3

The move is a backward grid. Each cell stores the minimum health required on entry, before the cell is applied.
