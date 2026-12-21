# Lesson: Live tally

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A live tally is a count of the events that arrive while a system is in one chosen mode. The system here is a radio channel with two modes, idle and live. The tally is an integer. It starts at 0. The channel starts idle.

`arm` is legal only while idle. It moves the channel to live and leaves the tally unchanged. `drop` is legal only while live. It moves the channel to idle and leaves the tally unchanged. `tick` is legal only while live. It adds 1 and leaves the channel live. Any other word is illegal. `arm` while live, `drop` while idle, and `tick` while idle are illegal too. A rejected event makes the result absent: `None` in Python and `null` in JavaScript.

Ending the log while the channel is live is legal. The tally is still the number of ticks that occurred during live stretches. An empty log returns 0. The log itself is left unchanged.

## Why it matters

Saving every word and then filtering the ticks would build a second list. The log may hold a hundred thousand events. The assignment asks for one pass and a fixed amount of extra memory.

The accepted prefix matters through two facts only. The first fact is the mode. The second fact is the tally. `arm` and `drop` change the mode. `tick` changes the tally, and only from the live mode. A scan that carries those two facts can forget the words already accepted.

A counter of every word would count `arm` and `drop` as if they were ticks. A flag alone would know the mode and would lose the tally. The step needs both facts at once. Their size does not grow with the log.

## How it is used

A broadcast log bills a station for the ticks it was on air. Arm and drop change the mode. Ticks between them are the bill. A tick outside a live stretch is a fault under this rule.

A line counter counts parts that pass a sensor while a shift is open. Open and close are not parts. A part sensed while the shift is closed rejects the log.

## On this kata

The invariant is the mode and the tally of the prefix accepted so far. The step reads one word. `arm` from idle sets the mode to live. `drop` from live sets the mode to idle. `tick` from live adds 1. Every other combination returns the absent answer.

`[]` returns 0. `["arm", "tick", "tick", "drop"]` counts two ticks and returns 2. `["arm", "tick"]` ends live and returns 1. `["tick"]`, `["drop"]`, and `["arm", "arm"]` fail at the first bad word. `["arm", "drop", "tick"]` fails because the tick arrives while idle. `["arm", "tick", "drop", "arm", "tick", "tick"]` has two live stretches. The ticks contribute 1, then 2, so the tally is 3. Ending live is a legal result.

The pass is linear. The extra memory is the mode and the tally.

## Check

In `["arm", "tick", "drop", "arm", "tick", "tick"]`, which events add to the tally, and why may the log end while the channel is still live?

[The drill](../../../lessons/the-drill.md)
