# Lesson: Flat tree

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A serialization is a single sequence of tokens that records both the values in a tree and the shape that held them. Preorder visits a node before either of its subtrees. It writes the node's value, then the entire left subtree, then the entire right subtree. The same rule applies inside every subtree.

A missing child has to appear in the sequence. Otherwise two different shapes can write the same values. The token `#` stands for one missing child. A present child is written by the same preorder rule. The empty tree is a separate case. It has no root to write, so its encoding is the empty string.

## Why it matters

A list of values in inorder, or a list by level, drops the holes. The tree with root 1 and children 2 and 3 can share a value listing with the tree whose root is 1, whose left child is 2, and whose only grandchild is 3 on the right of 2. The reader cannot see where the children were missing.

Naming every node and its parent would also record the shape. The `#` token avoids names. Each node still has two child slots, so the reader rebuilds the links from the order alone.

## How it is used

A compiler writes an expression tree to disk and reads the same shape back. A saved game stores a decision tree between sessions. A remote call sends a document as one line. The receiver rejects a line that ends early or continues after the tree is complete.

## On this kata

Writing walks preorder. A missing node writes `#`. A present node writes its integer, then its left subtree, then its right subtree. Commas separate tokens, with no spaces and no trailing comma. The empty tree writes the empty string. The characters of `-2` are one integer token.

Reading uses a cursor into the token list. Each call consumes one token. If the tokens run out, the text is illegal. A `#` returns an empty subtree. An integer builds a node, then reads its left subtree and its right subtree. Any other token is illegal. After the root is read, the cursor must sit at the end. The empty string returns an empty tree.

Root 1 with left child 2 and right child 3 writes `1,2,#,#,3,#,#`. Root -2 with right child 4 writes `-2,#,4,#,#`. The first `#` is the missing left child of -2. The text `-2,#,4,#` runs out before the right child of 4.

Each node and each hole is handled once, so both walks are linear in the number of nodes. A streaming read keeps the cursor and a stack proportional to the height. A bad or missing token can be rejected when it is required. Extra tokens can be rejected only after the root subtree has closed.

## Check

In the encoding `-2,#,4,#,#`, which token marks the missing left child of -2?

[The drill](../../../lessons/the-drill.md)
