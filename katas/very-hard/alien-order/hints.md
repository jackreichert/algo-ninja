# Hints

## 1

The first differing character between two neighbors says the earlier word's character comes first in the alien alphabet.

## 2

Letters with no incoming precedence can be next. If several can, pick the earliest in the ordinary alphabet.

## 3

The move is a topological order with a min-choice among ready letters. If you cannot place every letter, or a word precedes its prefix, return an empty string.
