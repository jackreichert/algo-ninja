# Hints

## 1

A window hash can drop the leaving character and add the entering character in one step.

## 2

When the window hash equals the needle hash, compare the actual slice before you record the index.

## 3

The move is a rolling hash. Start the next window one character later so overlaps such as `aa` inside `aaaa` are kept.
