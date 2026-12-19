# Hints

## 1

A list of nodes, then relink from the end, uses linear extra memory.

## 2

Save the next hop before you overwrite next. Otherwise the rest of the chain is gone.

## 3

Previous starts empty. When current falls off the end, previous is the new head. The old head is now the tail.
