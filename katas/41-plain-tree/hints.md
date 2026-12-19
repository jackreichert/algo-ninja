# Hints

## 1

A node stores a value, a left child, and a right child. Either child may be absent.

## 2

`left` and `right` build the child and return it. The caller uses that return value to keep attaching. A side that already has a child raises.

## 3

`inorder` lists the left subtree, then this value, then the right subtree. `height` is one more than the taller child. A missing child adds nothing.
