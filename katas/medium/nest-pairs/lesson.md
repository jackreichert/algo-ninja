# Lesson: Nest pairs

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A balanced string for a given number of pairs uses that many opening parentheses and that many closing parentheses. Every close matches an earlier open that is not already matched. In every prefix, the closes are at most the opens. No other character appears. Zero pairs gives one string, the empty string.

Each string appears once, in lexicographic order, with "(" before ")" at the first difference.

## Why it matters

Every string of length 2p over two characters can be written and then filtered. There are 2^(2p) of them, and the balanced ones are a thin subset. For eight pairs that alphabet already has 65,536 strings. The contract forbids building the invalid ones.

A check that waits until the end still builds "))((" and then rejects it. The counts have to be enforced on every prefix, so a bad continuation is never appended.

## How it is used

A generator of test expressions lists every legal nesting around a fixed number of factors. Each balanced string is one shape.

A compiler rejects a close that arrives while no block is open. That close is a prefix whose closes outnumber its opens.

The number of these strings, for each pair count, is the Catalan sequence. A counter can walk the same prefixes and add one at each finished string, without storing them.

## On this kata

Reject a negative pair count. Zero pairs yields a list holding the empty string. One pair yields "()".

Build from left to right. Track how many opens and closes you have written. Append "(" while opens remain below the requested total. Append ")" while closes remain below opens. Try "(" before ")". When the length reaches twice the pair count, emit the string.

Every partial string is a balanced prefix: closes never exceed opens, and opens never exceed the request. The string "())(" is never started. After "()", closes equal opens, so another ")" is illegal.

Trying "(" first yields lexicographic order. For two pairs, the first branch writes "((" and then must close twice, emitting "(())". The next branch writes "()(", then ")", emitting "()()". They differ at the second character, so "(())" comes first. The string "())(" has matching totals and is still absent, because the prefix "())" has more closes than opens.

The work follows the number of balanced prefixes, which is what the prune keeps. Eight is the largest pair count. Storing the finished strings dominates the memory.

## Check

For two pairs, why is "())(" never emitted, and which of "(())" and "()()" comes first?

[The drill](../../../lessons/the-drill.md)
