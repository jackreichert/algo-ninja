# Hints

## 1

Mark index 0 reachable before you read any character. The empty prefix is a legal split.

## 2

An index is reachable when some earlier reachable index ends a word that matches the slice between them.

## 3

The move is a boolean row over the prefixes. Put the words in a set. The last cell is the answer.
