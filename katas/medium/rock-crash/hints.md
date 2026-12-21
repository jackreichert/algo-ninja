# Hints

## 1

A rock that moves right, or a rock that moves left with nobody to its left, cannot crash with what is already stable. It waits on a stack.

## 2

A new left-mover crashes only with a right-mover on top of the stack. Smaller right-movers pop. A tie pops the right-mover and destroys the newcomer. A larger right-mover destroys the newcomer.

## 3

The move is a stack of survivors. Append the new rock only when it is still alive after that loop.
