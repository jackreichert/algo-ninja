# Hints

## 1

You do not store the string. You store two bits chosen from it.

## 2

Both mixes stay inside 32 bits. The slot is the mix modulo the table size.

## 3

might_contain is false when either slot is clear. A set slot is not proof the string was added.
