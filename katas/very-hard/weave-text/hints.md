# Hints

## 1

If the lengths differ from the text, stop. No interleaving can invent or drop a character.

## 2

A prefix of the text is a weave when its last character matches the next unused character of one string and the prefix before it was a weave.

## 3

The move is a boolean row over how much of `right` you have used, updated once per character of `left`. The corner is the answer.
