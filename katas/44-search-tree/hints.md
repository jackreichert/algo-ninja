# Hints

## 1

A node holds a value, a left child, and a right child. Go left when the new value is smaller. Go right when it is larger. An equal value is already in the tree.

## 2

Delete of a leaf unlinks that node. Delete of a node with one child links the parent to that child.

## 3

A node with two children copies in the next larger value, which is the leftmost node of the right subtree. Then delete that successor. The successor has no left child, so the second delete is one of the easy shapes. Count the removal once.
