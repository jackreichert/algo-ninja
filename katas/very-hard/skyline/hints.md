# Hints

## 1

Turn each building into a start event at `left` and an end event at `right`. Sort the events by `x`.

## 2

The live height is the tallest building that has started and not yet ended. A start adds a height. An end removes one.

## 3

A max-heap, with lazy deletion of heights that already ended, answers the live height. After every event at one `x`, append `[x, height]` only when the height changed.
