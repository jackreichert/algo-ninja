# Hints

## 1

A feature can ship when every predecessor has shipped. Count how many predecessors each feature has.

## 2

Always ship the alphabetically smallest feature that is ready. A heap does that.

## 3

If features remain and none is ready, a cycle exists. Some remaining features may simply depend on that cycle. Duplicate edges are one edge. A self-dependency is a cycle.
