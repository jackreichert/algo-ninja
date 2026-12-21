# Hints

## 1

You can stand on an index only if some earlier leap reached it. Track the farthest index reached so far.

## 2

If the index you are inspecting is past that farthest reach, every later index is past it too.

## 3

The move is one forward pass. Update the farthest reach with `index + jumps[index]`. Return true once that reach covers the last index.
