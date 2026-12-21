# Hints

## 1

A palindrome has a center. Odd lengths center on a letter. Even lengths center between two letters.

## 2

Grow a center while the two sides match. The slice you just grew is a candidate only when it is strictly longer than the best so far.

## 3

The move is expand-around-center, left to right. The first time a length wins, remember its start. Do not replace it with a later tie.
