# Lesson: Grouped labels

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Grouped labels are strings that contain the same characters with the same frequencies, in any order.

"eat", "tea", and "ate" are one group. Each has one e, one a, and one t. "tan" has a different multiset. Case matters, so "A" and "a" do not share a group. Empty strings share the empty multiset. Duplicates stay, in arrival order. Groups appear in the order of their first label. An empty input returns no groups.

## Why it matters

Comparing every pair of labels is quadratic, and each comparison walks the characters. Ten thousand labels make that too slow. Sorting the labels as ordinary strings does not gather a group either. In the example, "tan" arrives before "ate", and "ate" still belongs with "eat" and "tea".

A canonical key fixes the membership test. Two labels share a group exactly when their keys are equal. The key ignores order and keeps multiplicity.

## How it is used

A word list clusters anagrams so a puzzle can offer every rearrangement of a stem. A search index groups product codes that are the same bag of marks. A lab groups short reads that contain the same bases the same number of times when order inside the window does not matter.

## On this kata

For a fixed alphabet, count the characters and use that count tuple as the key. Over 26 letters the tuple has 26 numbers, and building it is linear in the label. Sorting the characters is another correct key. "eat", "tea", and "ate" all become "aet", while "tan" and "nat" become "ant", and "bat" becomes "abt". Sorting adds a log factor in the label length. The count tuple is what meets the linear bound. If the alphabet is all of Unicode, the key is the list of characters that actually occur, each with its count, sorted by the character. The cost then grows with the distinct characters in the label.

Walk the input once. The first time a key appears, append a new group. Every later label with that key appends to the group that exists. That preserves arrival order inside the group and first-appearance order among groups.

In ["eat", "tea", "tan", "ate", "nat", "bat"], "eat" opens the first group and "tea" joins it. "tan" opens the second group. "ate" has the key of "eat", so it joins the first group. "nat" joins "tan". "bat" opens the third. Two empty strings form one group of both. An empty input forms none.

For a fixed alphabet the scan is linear in the number of labels plus their total length.

## Check

The labels arrive as "eat", then "tea", then "tan", then "ate". Which group's first label is the group that receives "ate"?

[The drill](../../../lessons/the-drill.md)
