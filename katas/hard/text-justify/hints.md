# Hints

## 1

Greedily take the longest prefix of words that fits with one space between them.

## 2

If the line is the last line, or it holds one word, join with one space and pad the end.

## 3

Otherwise the gaps share `width - letters` spaces. Each gap gets the same base, and the leftmost gaps each get one of the remainder.
