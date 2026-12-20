# Lesson: Minimum heap

This lesson explains the idea. It does not show the moves that pass the tests.

## What it is

A minimum heap is a complete binary tree kept in heap order. Complete means every level is full except possibly the last, and the last level is filled from the left. Heap order means each parent's value is less than or equal to each of its children's values. The smallest value is therefore the root. A left child and a right child have no required order between them. Equal values may sit in either arrangement the parent rule allows.

The heap starts empty and holds integers. Push adds one occurrence of a value. Peek returns the smallest value and leaves it stored. Pop removes one occurrence of the smallest value and returns it. Size counts every stored value, including duplicates. Peek and pop on an empty heap raise.

## Why it matters

A sorted list keeps the smallest value at the front. Inserting a value into that list shifts a tail of values. Removing the front shifts the tail again. Both steps take time that grows with the length. The contract asks push and pop to take time logarithmic in the size, and peek and size to take constant time.

Heap order is a weaker demand than full sorted order. Only the parent rule is required. The complete shape keeps every path from the root down to a leaf short. The number of nodes on a longest path grows like the logarithm of the number of nodes. Push and pop are budgeted one such path. They are not budgeted a rebuild of the whole tree. Peek reads the root, which the parent rule has already made the minimum. Size reads how many values are stored.

A binary search tree can also surface a minimum. It orders every key, and a plain one can collapse into one long path. The heap keeps short paths by filling level by level, and the value it promises at the root is the minimum.

## How it is used

A scheduler stores jobs by deadline. The next job is the smallest deadline. Push adds a job. Pop takes that job. Other jobs obey only the parent rule.

A shortest-path search stores cities by the best distance known so far. The next city to settle is the smallest distance. The heap yields that city at the root. A running median can keep the larger half of a sample the same way: the root is the smallest of those large values.

## On this kata

The heap starts empty. Push 5, then 1, then 4. Peek returns 1, and the size remains 3. The root is 1 because a parent is less than or equal to each child, so the smallest value cannot sit below a larger parent. Three pops return 1, then 4, then 5. Each pop removes one occurrence of the current smallest value. Duplicate values are allowed. Equal values may come out in either order.

Peek and size are constant time. Push and pop are logarithmic in the number of values.

## Check

After the pushes of 5, then 1, then 4, why is the value at the root 1?

[The drill](../../../lessons/the-drill.md)
