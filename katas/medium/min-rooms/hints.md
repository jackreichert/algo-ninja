# Hints

## 1

Merging ranges answers a different question. You need the peak number of meetings open at once.

## 2

Sort by start. Keep the end times of meetings that still hold a room, earliest end on top.

## 3

Free a room when its end is at or before the next start. For equal starts, process the earliest end first. A zero-length meeting needs a room but immediately releases it.
