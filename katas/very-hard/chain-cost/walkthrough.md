# Walkthrough: Chain cost

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the minimum multiplication cost of a fixed chain. Reordering is not allowed.

### Gotchas

- Multiplying from the left and stopping is one parenthesization. It is not always the cheapest.
- The cost uses three dimensions: the rows of the left piece, the shared middle, and the columns of the right piece. Using only two of them undercounts.

## 2. The solutions

### Slow version

Try every legal parenthesization. The number of them grows like the Catalan numbers.

### Insight

Any full parenthesization has a last product. That product splits the chain into two shorter chains whose costs are already optimal. Add `rows * middle * cols` for the last product and keep the split with the smallest sum.

### Walk `[10, 20, 30]`

- Two matrices, one split, between them.
- Cost is `10 * 20 * 30 = 6000`.
- `[10, 20]` never enters the split loop and returns 0.

### Cost

Cubic in the number of matrices, and quadratic extra memory.

## 3. The code

```python
def chain_cost(dims: list[int]) -> int:
    matrices = len(dims) - 1
    if matrices <= 1:
        return 0
    cost = [[0] * matrices for _ in range(matrices)]
    for length in range(2, matrices + 1):
        for start in range(matrices - length + 1):
            end = start + length - 1
            best = None
            for split in range(start, end):
                here = (
                    cost[start][split]
                    + cost[split + 1][end]
                    + dims[start] * dims[split + 1] * dims[end + 1]
                )
                if best is None or here < best:
                    best = here
            cost[start][end] = best
    return cost[0][matrices - 1]
```

## Follow-ups

How would you recover one parenthesization, not only its cost?

What changes if the matrices were allowed to be reordered before multiplying?
