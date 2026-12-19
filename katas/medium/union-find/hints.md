# Hints

## 1

Give every item a parent. At the start, each item is its own parent, and the count equals the size. Find follows parents until an item is its own parent. That item represents the group.

## 2

Union finds both representatives. When they differ, point one parent link at the other representative and subtract one from the count. When they match, the items were already together.

## 3

On the way out of find, point every item you walked at the representative. When the ranks are equal, add one to the rank of the representative that remains. Attach the smaller rank under the larger rank.
