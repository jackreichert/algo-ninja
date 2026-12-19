# Hints

## 1

A path to each name, then the shared prefix, is a correct answer.

## 2

One walk can do it. A node is the split when the two names fall in different child subtrees.

## 3

A node is an ancestor of itself. If one name is missing, throw the answer away. Count distinct target names in each subtree. The first subtree completed with all targets gives the lowest lead. An explicit stack can handle a chain of 10,000 nodes.
