# Hints

## 1

A node holds a value, prev, and next. Keep a sentinel at each end. Link the head sentinel's next at the tail sentinel, and the tail sentinel's prev at the head sentinel.

## 2

Append inserts a node before the tail sentinel. Prepend inserts a node before the node that currently follows the head sentinel. Rewire both neighbors, not only the new node.

## 3

Delete walks from the head sentinel until it sees the value, then points the two neighbors at each other. Walk backward from the tail sentinel when you build the reversed list. That walk is how you know prev is real.
