# Lesson: Plain tree

This lesson explains the idea. It does not show the moves that pass the tests.

## What it is

A binary tree is a finite set of nodes with one distinguished node, the root. Every other node has exactly one parent. Each node has at most two children, and the two sides are ordered. A left child and a right child are different positions, even when one of them is empty.

In this course the tree is not a container sitting beside the nodes. The root node is the tree. A node with no children is a leaf. The child of a node is itself a binary tree, called a subtree.

Two facts come with the shape.

An inorder listing is defined by recursion. List the left subtree, then the value at this node, then the right subtree. The same rule applies inside every subtree. An empty subtree contributes no values.

The height of a node is the number of nodes on a longest path from that node down to a leaf. A leaf has height 1. A missing child is an empty tree and has height 0. The same number is one more than the larger height of the two children.

## Why it matters

A list records a sequence. A tree records a hierarchy and a branch. An expression contains smaller expressions. A decision splits into two next decisions. A directory contains directories. The binary tree is the smallest structure that still has a left and a right, so it is where the study of branching data starts.

The shape also sets the cost of later work. A path from the root to a leaf is the sequence of choices that reach one record. When every path is short, a search along one path inspects far fewer nodes than a scan of the whole collection. Something has to keep the tree from collapsing into one long path. This exercise leaves that job alone. It builds the shape the caller asks for, so the walks are visible before any balancing is.

The definition is already a recursive one. A fact about a node is a fact about its subtrees, plus a constant amount of work at the node. Inorder and height are the first two instances. Later exercises sum a path from the root to a leaf, list one level at a time, and keep smaller keys on the left.

## How it is used

A compiler stores an expression as a tree. For `(2 + 3) * 4` the root holds the multiplication. Its left subtree holds the addition of 2 and 3. Its right child holds 4. The walk that visits the left subtree, then the operator, then the right subtree prints the expression in the ordinary infix order. That walk is inorder.

A tournament bracket is a binary tree. Each internal node is a match between the winners of two subtrees. The height of a match is the number of matches on a longest chain from that match down to a player, counting the match itself.

File indexes and scene graphs often allow more than two children. The discipline you practice here still applies. Visit each node once. Measure a longest downward path. Refuse to throw away a subtree by accident. The limit of two children is a teaching constraint. The idea is the branch.

## On this kata

The caller builds the tree one node at a time and chooses the side. Attaching a child returns that child, so the next attachment can be made in the subtree. If the chosen side is already occupied, the operation is rejected and the tree stays as it was. Replacing the child would discard every node under it.

Start at 1. Attach 2 on the left, and attach 4 on the left of 2. Attach 3 on the right of 1. Inorder emits 4, then 2, then 1, then 3. The longest downward path has three nodes, so the height of the root is 3.

The listing follows the links. A root 2 with left child 5 and right child 1 lists 5, then 2, then 1.

Attaching a child is constant time. A full listing or a height computation looks at each node in the subtree a constant number of times, so both are linear in the number of nodes.

## Check

A node has one child, and that child is a leaf. What is the height of the node?

[The drill](../../../lessons/the-drill.md)
