# Hints

## 1

A set of node identities works, and it uses linear memory.

## 2

Move one pointer one hop and another pointer two hops.

## 3

Compare identity, not value. If the fast pointer falls off, there is no cycle. If they land on the same node, there is.
