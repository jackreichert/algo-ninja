# Hints

## 1

Try making 6 with coins 1, 3 and 4. Compare starting with a 4 against starting with a 3.

## 2

If the last coin is worth 3, what smaller amount must you already know how to make? Let best[0] be zero and mark other amounts unreachable at first.

## 3

Walk values upward so a coin can be reused. A cell that never improves is impossible. Do not use zero as the impossible marker.
