# Hints

## 1

The nested scan is the baseline. Each day only cares about a later warmer day.

## 2

Keep indexes whose warmer day is still in the future. The most recent of those is the coolest.

## 3

When today is strictly warmer, it answers every cooler index on top of that stack. Distance is today minus that index.
