# Hints

## 1

If `1` is absent, the answer is `1`. The answer is never larger than `len(values) + 1`.

## 2

A positive `k` inside `1 .. n` belongs in seat `k - 1`. Numbers outside that range are noise.

## 3

Place each useful value into its own seat, on a copy. The first seat whose value is not `index + 1` names the missing positive.
