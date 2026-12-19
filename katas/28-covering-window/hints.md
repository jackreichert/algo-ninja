# Hints

## 1

Count the characters the requirement still needs.

## 2

Grow the right end until every required count is met. Then move the left end forward while the window still covers.

## 3

Remember the shortest window you have seen. Replace it only when the new one is strictly shorter, so the leftmost wins a tie.
