# Hints

## 1

An escaped `O` touches the border, or touches another `O` that does.

## 2

Mark every `O` reachable from the border before you decide what to rewrite.

## 3

The move is a border flood. After the mark, every unmarked `O` becomes `X`, and every mark turns back into `O`.
