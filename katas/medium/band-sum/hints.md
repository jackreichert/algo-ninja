# Hints

## 1

The sum from index `i` to `j` is the prefix through `j` minus the prefix through `i - 1`.

## 2

As you walk, remember how often each prefix sum has already appeared.

## 3

At each index, add the number of earlier prefixes equal to `running - target`. That count is the new slices that end here.
