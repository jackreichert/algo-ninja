# Lesson: Prefix tree

This lesson explains the idea. It does not show the moves that pass the tests.

## What it is

A prefix tree stores words so that a shared beginning is stored once. Each step from a parent to a child consumes one character. A word is a path from the root, one character per step. Two words that begin the same way share the nodes of that beginning and split at the first character where they differ.

A prefix of a word is any beginning of it, including the whole word. The structure has to tell two questions apart. An exact query asks whether that full word was stored. A prefix query asks whether any stored word has that beginning. Storing a long word shares a path with its own beginnings. Those beginnings are not automatically stored words.

The empty prefix is a beginning of every word, and the contract says it matches even when no word has been stored. The empty word is a real word of length zero. It is present only after it has been inserted.

## Why it matters

A list of words answers an exact query by scanning the list, and it answers a prefix query by the same scan. Words that share a long beginning pay for those characters again at every word.

A hash table of whole words answers an exact query by hashing the characters of that word. It has no path that groups the words under a shared beginning. A prefix query then scans every stored word, or else every prefix of every word was inserted as if it were its own word. That second choice makes the exact query for a shorter beginning succeed when only the longer word was stored. The prefix tree keeps the shared path and still remembers which full words were inserted.

## How it is used

An editor uses the tree for completion. The characters typed so far are a prefix, and the stored words under that beginning are the suggestions. A spell checker asks the exact question for the word in front of the cursor. A contact list filters as each letter arrives, which is a prefix query against names. The kata asks only for the two booleans, not for the list of matches.

## On this kata

The tree starts with no words. Insert stores one whole word, including the empty word if the caller supplies it. Contains is true only for a word that was inserted. A prefix query on a nonempty string is true when some stored word begins with that string. A stored word counts as a prefix of itself. Each lookup takes time proportional to the length of the query, because it follows one character step per character. The examples use lowercase letters. The tree accepts any character the caller inserts.

Insert `apple`. Contains `apple` is true. Contains `app` is false. The prefix query for `app` is true, because `apple` begins with those three letters. Then insert `app`. Contains `app` becomes true. The shorter word is now a stored word, not only a beginning of the longer one.

## Check

After inserting only `apple`, why is the exact query for `app` false while the prefix query for `app` is true?

[The drill](../../../lessons/the-drill.md)
