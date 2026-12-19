# Hints

## 1

Comparing every pair is the slow version. A map key should be the multiset of characters.

## 2

Sorting the characters makes that key. A set of characters is the wrong key, because counts matter.

## 3

Append words in input order. Emit groups in the order their key first appeared. Do not change case.
