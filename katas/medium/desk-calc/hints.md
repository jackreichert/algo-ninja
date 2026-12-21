# Hints

## 1

Read a number one digit at a time. Remember the operator that will apply to it, which starts as `+` in front of the first number.

## 2

When the next operator begins, apply the operator you were holding. `+` and `-` push a signed term. `*` and `/` combine with the term already on the stack.

## 3

The move is a stack of terms. At the end, sum the stack. Division uses truncation toward zero, not floor division.
