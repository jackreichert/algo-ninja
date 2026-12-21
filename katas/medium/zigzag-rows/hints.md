# Hints

## 1

Walk the tree one row at a time, always collecting children from left to right.

## 2

Keep a direction flag. After you record a row, flip the flag for the next row.

## 3

The move is a row walk. Reverse the values of every second row before you append them. Do not reverse the order in which you visit children.
