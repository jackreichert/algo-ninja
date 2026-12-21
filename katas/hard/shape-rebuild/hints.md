# Hints

## 1

The first preorder value is the root. Find that value in the inorder walk.

## 2

Values left of the root in inorder are the left subtree. Values right of it are the right subtree. They occupy the next preorder slots in that same split.

## 3

The move is to rebuild each span from its preorder root and its inorder split. A map from value to inorder index avoids a fresh search.
