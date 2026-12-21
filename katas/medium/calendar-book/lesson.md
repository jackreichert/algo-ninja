# Lesson: Calendar book

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

The calendar remembers accepted closed intervals. A new request is accepted only when it shares no time, including an endpoint, with any of them.

## Why it matters

Checking the request against every earlier request, including rejected ones, blocks a slot that was never booked. The accepted set is the only one that occupies time.

## How it is used

A room request log, a dock reservation list, or any first-come booking of closed time spans returns this accept-or-reject tape.

## On this kata

On `[[10, 20], [15, 25], [20, 30]]` the first request is kept. The second overlaps the open middle and is dropped. The third touches `20`, which is still inside the first booking, so the answer is `[True, False, False]`. `[1, 2]` then `[3, 4]` never meet, so both stay true.

## Check

Why is `[20, 30]` false even though `[15, 25]` was not accepted?

[The drill](../../../lessons/the-drill.md)
