# Hints

## 1

A chain of one matrix is free. A chain of two matrices has only one product.

## 2

To multiply matrices `i` through `j`, pick the last product. That split pays `dims[i] * dims[k + 1] * dims[j + 1]` plus the cost of the two shorter chains.

## 3

The move is a span table filled by length. Each span keeps the minimum over its legal last splits.
