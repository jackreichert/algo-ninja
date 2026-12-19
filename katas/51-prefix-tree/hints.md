# Hints

## 1

A set answers the exact-word question. A prefix question would scan the set.

## 2

Share the letters. Each node holds the next characters, and one flag says a word ends at that node.

## 3

Insert sets the flag on the last character. contains needs the flag. starts_with only needs the path. An empty prefix stops on the root.
