# Hints

## 1

Smaller keys live on the left. The smallest key in the tree is the last left child.

## 2

Visit the left subtree, then the node, then the right subtree. Each node you finish counts as one rank.

## 3

The move is an inorder walk. Stop when the count reaches `k`. That node's value is the answer.
