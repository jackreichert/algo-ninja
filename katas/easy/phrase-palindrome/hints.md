# Hints

## 1

Strip the phrase and reverse it. That works. You can also compare from both ends and never build a second string.

## 2

Move a left index forward and a right index backward. Skip characters that are not letters or digits.

## 3

Compare the two ends in lower case. If they differ, it is not a palindrome. An empty phrase, and a phrase with no letters, is a palindrome.
