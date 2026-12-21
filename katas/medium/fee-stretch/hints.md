# Hints

## 1

Track two states: the best profit while holding a share, and the best profit while holding cash.

## 2

Selling moves from the holding state to cash and subtracts `fee` once. Buying moves from cash to holding and pays the price.

## 3

Each day, cash becomes the max of staying in cash or selling today. Holding becomes the max of staying in the share or buying today from today's cash.
