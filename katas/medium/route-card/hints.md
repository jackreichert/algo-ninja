# Hints

## 1

The lanes and the moves are data. The loop should not mention a particular lane or mark.

## 2

Check the card before the first mark. Two rows with the same lane and mark and a different next lane are a bad card, even if the marks never use that row.

## 3

Read one code point at a time. No row for the current lane and that mark rejects the string. An empty string stays in the start lane and checks accept.
