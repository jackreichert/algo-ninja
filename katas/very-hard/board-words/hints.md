# Hints

## 1

A corner neighbor is not a step. Draw the four side neighbors before you chase a word.

## 2

While a path stands on a cell, that letter is unavailable. Put it back when the path retreats, or a later word will see a hole.

## 3

Store the words in a trie and search from every cell. A node that ends a word records that word. Sort the set at the end.
