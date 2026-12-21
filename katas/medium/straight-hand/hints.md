# Hints

## 1

If `len(hand)` is not divisible by `width`, return false. Count how many cards of each value you hold.

## 2

The smallest remaining value has to start a group. Nothing smaller can sit in front of it. That group consumes one card from each of the next `width` values, repeated for every copy of the start.

## 3

The move is a count map walked in sorted order. If any step of a required run is short, the hand cannot be dealt.
