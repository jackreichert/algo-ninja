# Hints

## 1

The answer has `n + 1` entries, and the entry at `0` is `0`.

## 2

Shifting `i` right by one drops its last bit. The count of the rest is already known.

## 3

Set `ans[i]` to `ans[i >> 1]` plus `1` when `i` is odd. An even `i` adds nothing.
