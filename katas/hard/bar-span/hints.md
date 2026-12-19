# Hints

## 1

For each bar, the widest rectangle of that height runs until a strictly shorter bar on each side.

## 2

A stack of increasing heights remembers bars whose right bound you have not seen yet.

## 3

When a shorter bar arrives, pop. The width is from the new top of the stack to the bar that just arrived. A final zero bar flushes the stack.
