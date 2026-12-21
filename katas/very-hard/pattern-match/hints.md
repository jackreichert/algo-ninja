# Hints

## 1

The empty pattern matches only the empty text. A pattern of stars can match the empty text by taking each star zero times.

## 2

A letter or a dot consumes one character and asks whether the prefixes before them matched.

## 3

The move is a boolean table. A star either drops its unit, using the cell two steps back in the pattern, or repeats the unit when the current character matches that unit.
