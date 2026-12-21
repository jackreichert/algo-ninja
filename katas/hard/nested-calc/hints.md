# Hints

## 1

A `(` starts a value of its own. Compute that value, then treat it as the number the operator in front of the parenthesis was waiting for.

## 2

Keep a running total and a sign, `+1` or `-1`. An operator flushes the number you just finished and installs the next sign.

## 3

The move is a recursive read, or an explicit stack of totals and signs. A `)` flushes its number, returns the total, and hands that total back as a number.
