# Hints

## 1

A span that ends on a mismatch has length 0. You cannot jump over the mismatch and keep the earlier letters.

## 2

When the characters match, the span is one longer than the span that ended one row up and one column back.

## 3

The move is the longest common substring row. Keep a running best. One previous row is enough.
