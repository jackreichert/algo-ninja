# Hints

## 1

A car's free arrival time is `(target - position) / speed`. Only a car starting behind can be blocked, and only by a fleet closer to the target.

## 2

Sort by position descending. Walk from the front of the road. If the new car arrives later than the fleet ahead, it is a new fleet. If it arrives no later, it joins and disappears into that fleet's time.

## 3

The move is one pass after the sort. Keep the arrival time of the current lead fleet as a pair of integers so the comparison does not round.
