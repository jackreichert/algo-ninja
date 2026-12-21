# Lesson: Ticket loop

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

The tickets form a directed Eulerian path from `JFK`. Sorting the outgoing edges and recording airports after the recursive trips yields the lexicographically smallest route.

## Why it matters

A forward greedy choice can fly the smallest code into a dead end while tickets remain elsewhere. Postponing the write until the side trip returns lets that dead end sit at the tail, where it belongs.

## How it is used

A travel itinerary that must burn every coupon, a mail route that uses every directed street once, and a plotter that must traverse every directed stroke all want this order.

## On this kata

The first sample has only one route, `JFK MUC LHR SFO SJC`. The second sample has two routes that both use every ticket. Leaving `JFK` toward `ATL` beats leaving toward `SFO`, and the rest of that route is `JFK SFO ATL SFO`. Taking `KUL` before `NRT` from `JFK`, when `NRT` is the only way back, would strand you. The post-order walk emits `JFK NRT JFK KUL` instead.

## Check

On the second sample, why is the route that starts `JFK SFO` a valid use of the tickets and still not the answer?

[The drill](../../../lessons/the-drill.md)
