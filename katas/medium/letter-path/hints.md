# Hints

## 1

Try every cell as the start of the word.

## 2

From a cell that matches the next letter, step to a side neighbor for the letter after that.

## 3

Mark the cell used while you are in that path, and clear the mark when the path returns. Otherwise a later start cannot use it.
