# Hints

## 1

If `end` is missing from the dictionary, return 0 before you search. If `begin` is already `end`, the chain has length 1.

## 2

From a word, try changing each position to each letter. Keep the change only when the new word is in the dictionary and you have not queued it.

## 3

The move is a breadth-first search on the word graph. The distance stored with the first visit is the shortest chain length.
