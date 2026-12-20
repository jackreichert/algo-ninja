# Lesson: Window peaks

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A window peak is the largest value inside k consecutive positions, reported once for every full placement of that window.

The window starts at the left and moves one position at a time. The number of answers is the length minus k, plus one. Neighbors may share a maximum, and each still reports it. A width below 1, or a width greater than the list, is an error. An empty list has no legal width.

## Why it matters

Scanning each window from scratch costs a factor of k per window. A hundred thousand values make that too slow. The aimed bound is linear in the length.

A heap can track the values in the current window, but the value that slides off the left is not always the largest. Removing a buried entry adds a log factor. Each value should enter the structure once and leave once.

The structure is a deque, a queue open at both ends. It stores indexes of candidates.

## How it is used

A sensor reports the highest reading in each trailing minute. A market chart reports the trailing high over each window of trades. A scheduler reads the peak load of every k-minute stretch as the window slides across a day. The output is one maximum per position.

## On this kata

Indexes in the deque increase from front to back, and their values strictly decrease. The front index lies inside the window, and its value is the maximum. A smaller value stays behind it only when it is newer, because it can become the maximum after the front slides out.

When the right edge reaches index i, drop the front index if it is now left of the window. The window starts at i minus k plus 1. Drop indexes from the back while their values are strictly smaller than the value at i. Each is older and smaller, so no window that contains i can peak on it. Push i. Once i is at least k minus 1, record the value at the front.

Every stored index lies inside the window, and the values decrease toward the back. Each index is pushed once and removed once. The scan is linear. The deque holds at most k indexes.

In [2, 1, 4, 3] with width 2, the windows are [2, 1], [1, 4], and [4, 3]. The first reports 2. When 4 arrives, both 2 and 1 are smaller and older, so both leave, and [1, 4] reports 4. In [4, 3] the value 3 is smaller, so 4 stays at the front and the window reports 4. The result is [2, 4, 4].

[4] with width 1 reports [4]. [1, 3, 2] with width 3 has one window and reports [3].

## Check

When 4 arrives in [2, 1, 4, 3] with width 2, both 2 and 1 leave the deque. What are the last two peaks in the result?

[The drill](../../../lessons/the-drill.md)
