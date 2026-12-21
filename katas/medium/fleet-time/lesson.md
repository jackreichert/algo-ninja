# Lesson: Fleet time

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Nearest the target first, each car either opens a fleet because it is slower than the fleet ahead, or joins that fleet because it would have arrived sooner and must slow down.

## Why it matters

Once two cars meet, the slower arrival time is the only one that matters. The faster car cannot pass, so it adds no fleet and does not change the arrival.

## How it is used

A single-lane highway into a toll booth, a merge of convoys, and packets that cannot pass on a wire all collapse into fleets this way.

## On this kata

Target 12 collapses the cars at 10 and 8 into one fleet, holds the cars at 5 and 3 in a second, and leaves the car at 0 as a third. One car is one fleet. Target 10 with cars at 8 and 6 does not collapse, because the rear car's time is longer than the lead car's time.

## Check

Why do the cars at positions 10 and 8 form one fleet even though their speeds differ?

[The drill](../../../lessons/the-drill.md)
