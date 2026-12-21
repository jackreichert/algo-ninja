# Lesson: Palindrome count

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Each palindromic slice has a center and a radius. Counting every successful expansion counts every slice once.

## Why it matters

Keeping only the longest palindrome under-counts. `aaa` has one longest slice and five shorter ones that the contract still wants.

## How it is used

A text metric for how mirrored a string is, a scoring pass over a DNA window, and a UI badge that counts palindromic selections all want the count.

## On this kata

On `aaa`, the first letter grows into `aa` with the second letter and then stops. The middle letter grows into `aaa`, and the even center between the first and second letters is `aa`. The even center between the second and third is the other `aa`. Together with three singles, the count is 6.

## Check

Why is `palindrome_count('aa')` equal to 3 and not 2?

[The drill](../../../lessons/the-drill.md)
