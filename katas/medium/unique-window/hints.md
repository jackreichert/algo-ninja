# Hints

## 1

Extend the right edge one character at a time. When the new character is already in the window, how far must the left edge move?

## 2

A repeat inside the window means the left edge jumps to just after the previous copy of that character.

## 3

A copy that already sits before the left edge is not inside the window. Do not jump backward.
