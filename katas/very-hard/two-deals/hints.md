# Hints

## 1

A first deal and a second deal each have a buy state and a sell state.

## 2

The first buy is `-price`. The first sale adds `price` to that buy. The second buy spends the first sale's profit.

## 3

Walk the days once. Keep the best first buy, first sale, second buy, and second sale. The answer is the best second sale, which can stay `0`.
