# Hints

## 1

Search as in a search tree. A smaller key belongs in the left subtree. A larger key belongs in the right.

## 2

A node with one child is replaced by that child. A node with no child becomes `None`.

## 3

The move is successor deletion. Copy the successor's value onto the node, then delete the successor from the right subtree. The successor has no left child.
