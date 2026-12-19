# Hints

## 1

Checking every start index is correct. A mismatch throws away the characters you already matched.

## 2

The needle knows, for each prefix, the longest shorter prefix that is also a suffix of it. That is the border.

## 3

On a mismatch, set the matched length to that border and try the same haystack character again. Do not restart at zero unless the border says so.
