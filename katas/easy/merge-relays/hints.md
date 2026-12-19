# Hints

## 1

Copy the values, sort, and build new nodes. That works, and it spends linear memory. The chains are already sorted.

## 2

Look at the two heads. Link the smaller one onto the answer and advance that chain. On an equal value, the contract says which chain wins.

## 3

A dummy head lets you attach the first node without a special case. When one chain ends, attach the other head. Return the node after the dummy.
