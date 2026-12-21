# Hints

## 1

The empty prefix of `word` has one way before you read `text`. That way is 'match nothing yet'.

## 2

A letter in `text` can extend every prefix of `word` that was waiting for that letter. It can also be skipped.

## 3

The move is a one-row subsequence count. Update the row from the end of `word` backward so one text letter does not use itself twice.
