# Lesson: Phrase palindrome

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A palindrome reads the same forward and backward. A phrase palindrome keeps that property after case is ignored and only letters and digits remain.

Case is ignored by treating the two cases of one letter as the same character. A comma, a space, a colon, and every other mark are skipped. Digits are kept. They are significant characters, in the same way letters are.

The cleaned reading of "A man, a plan, a canal: Panama" is the same from either end, so the phrase is a palindrome. "race a car" is not. The empty string has no pair that can disagree, so it is a palindrome. A string with no letter and no digit is the same situation. In "0P" both characters count. The digit 0 and the letter P differ, so "0P" is not a palindrome.

## Why it matters

Copying the kept characters into a fresh string makes the test easy to see. The copy occupies memory that grows with the phrase. A caption or a log line can be a hundred thousand characters long. The assignment asks for one pass and a fixed amount of extra memory.

Two positions do the comparison in place. One starts at the first character. The other starts at the last. A position whose character is neither a letter nor a digit moves inward, and the other position waits. When both characters count, they must agree after case is folded. Then both positions move inward. A disagreement ends the test. If the positions meet or cross with no disagreement, the phrase is a palindrome.

Each character is examined a constant number of times. The extra memory is the two positions.

## How it is used

An identifier scheme sometimes requires a code to match its own reverse once separators are stripped. The check is this scan. It rejects a transcription that is not symmetric.

An editor can highlight a selected sentence that reads the same either way. Spaces and punctuation drop out. Case folds. The sentence is the text.

Sequence tools look for a strand that matches its reverse complement. The alphabet there is bases. The scan from both ends is the same shape. This kata uses letters and digits, and ordinary case folding.

## On this kata

The invariant is the middle span. Every counted character outside the two positions has already matched a partner. The step inspects the character under the left position or the right position. A character that does not count moves that position inward. Two counted characters must match after case is folded, and then both positions move inward.

"A man, a plan, a canal: Panama" matches until the positions meet, so the result is true. "race a car" reaches a counted pair that differs, so the result is false. The empty string performs no comparison and returns true. "0P" compares 0 with P and returns false.

The scan is linear in the length of the text. The extra memory does not grow with the text.

## Check

In "0P", which two characters are compared, and why is the phrase not a palindrome?

[The drill](../../../lessons/the-drill.md)
