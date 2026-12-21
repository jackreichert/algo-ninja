# Hints

## 1

The next output value is the smallest head among the lanes that still have values.

## 2

After you take a head, the next value in that same lane becomes the new head. Empty lanes never enter the choice.

## 3

The move is a min-heap of the current heads. Each pop appends one value and pushes that lane's next value.
