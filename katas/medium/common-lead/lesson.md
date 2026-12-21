# Lesson: Common lead

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A reporting tree is a binary tree of names. The chain of command for a person is that person plus every ancestor up to the root. An ancestor is a node on the path from the person up to the root. The deepest common lead of two people is the shared ancestor farthest from the root.

If one person sits on the chain of the other, that higher person is the common lead. If both requests name the same person and that person is present, the lead is that person. Depth here means distance from the root. A deeper node has the longer downward path.

## Why it matters

Climbing from each person to the root produces two chains. The shared name nearest the root is too high. The shared name farthest from the root is the answer. Building both chains takes space proportional to the height, and it needs a parent link or a recorded path.

One downward walk finds the same person. A node covers a requested name when the name is its own value, or when a subtree covers that name. The deepest common lead is the first node, on the way back up, whose subtree covers both requests. Every ancestor of that node also covers both, and each ancestor is shallower. The walk keeps the deeper node as the answer on the way to the root.

## How it is used

A source history asks for the newest commit that is an ancestor of two branches. An organization chart asks who manages both of two employees. A taxonomy asks for the most specific category that contains two items.

## On this kata

Walk left, then right. Bring back which requested names appear in each subtree, and count the current node when its name is requested. If both requests use the same name, one matching node covers them.

The lead is the node where the two names first meet. They meet when the two subtrees cover one name each, when the node is one name and a child holds the other, or when both requests name the node itself. Otherwise pass a resolved lead upward, or pass the fact that a name is still missing. If either name never appears, or the tree is empty, the result is nothing. Names are unique.

The prompt's tree has root a, children b and c, with d and e under b, and f under c. The chain for d is d, b, a. For d and e, b is the first node that covers both, so the lead is b even though a covers them too. For d and f the names meet at a. For b and d, b is itself one request and its subtree holds d. For d and d the lead is d. For d and z the name z never appears.

Each node is visited once. The time is linear in the number of nodes, up to 10,000. The stack follows the height.

## Check

For d and e, why is the lead b rather than a?

[The drill](../../../lessons/the-drill.md)
