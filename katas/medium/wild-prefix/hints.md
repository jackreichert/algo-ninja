# Hints

## 1

Store each word as a path of characters. Mark the node where a word ends.

## 2

A normal character follows one child. A dot may follow any child.

## 3

The move is a trie search. At a dot, try every letter branch. Accept a pattern only when the walk ends on a word mark.
