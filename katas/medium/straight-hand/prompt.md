# Straight hand

`hand` is a collection of card values. `width` is at least 1. Return whether you can deal every card into groups of `width` consecutive values. Each card is used once. Duplicate values are separate cards, and they do not extend a run by themselves.

The result is a yes or no, not the list of groups. If the number of cards is not a multiple of `width`, the answer is false. A width of 1 always succeeds, because each card is a group of its own.

## Contract

```python
def straight_hand(hand: list[int], width: int) -> bool:
```

```javascript
export function straightHand(hand, width) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
straight_hand([1, 2, 3, 6, 2, 3, 4, 7, 8], 3) is True
straight_hand([1, 2, 3, 4, 5], 4) is False
straight_hand([1], 1) is True
straight_hand([1, 1, 2, 2, 3, 3], 2) is False
```

The true hand splits into `1 2 3`, `2 3 4`, and `6 7 8`. Five cards cannot fill groups of four. One card is a straight of width 1. Two of each of `1, 2, 3` can form two straights of width 3, but not three straights of width 2: after the 1s take the 2s, the leftover 3s have no 4s.

## Constraints

- Card values are integers. `width` is at least 1.
- Every card is used once. Groups are consecutive values, not consecutive positions.
- The hand may be unsorted, and duplicates are real extra cards.

## In the interview

Why is it safe to start each group at the smallest value that still has cards left, instead of trying every possible start?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 171
```
