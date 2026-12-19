# Hints

## 1

Store the height on each node. A leaf is 1. A missing child is 0.

## 2

The lean is the left height minus the right height. Past 1 or below -1, that node rotates.

## 3

If the heavy child leans the opposite way, rotate that child first. Then rotate the node.
