# Walkthrough: Queen board

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the number of ways to place `n` non-attacking queens. Symmetries are not folded together.

### Gotchas

- Treating `n` 0 as impossible returns 0. The empty placement is one way.
- Marking only columns, and forgetting a diagonal, counts boards where queens still attack on a slant.

## 2. The solutions

### Slow version

Generate every way to drop `n` queens on the board and test attacks afterward. Most of those placements die for a reason you could have seen on the second queen.

### Insight

One queen per row reduces the search to a permutation of columns, with both diagonal families banned. Store used columns, used `row - col`, and used `row + col`. Recurse. Unmark on the way back so the next column can try the same row.

### Walk `n` of 2

- Row 0, column 0 claims diagonal `0` and anti-diagonal `0`.
- Row 1, column 0 is a used column. Column 1 has `row - col = 0`, already used.
- The symmetric first move also fails. The count stays 0.
- `n` of 4 survives two of these branches, and `n` of 8 survives 92.

### Cost

The search is exponential in `n`, pruned by the three sets. Extra memory is proportional to `n`.

## 3. The code

```python
def queen_board(n: int) -> int:
    if n == 0:
        return 1
    used_col: set[int] = set()
    used_diag: set[int] = set()
    used_anti: set[int] = set()
    count = 0

    def place(row: int) -> None:
        nonlocal count
        if row == n:
            count += 1
            return
        for col in range(n):
            diag = row - col
            anti = row + col
            if col in used_col or diag in used_diag or anti in used_anti:
                continue
            used_col.add(col)
            used_diag.add(diag)
            used_anti.add(anti)
            place(row + 1)
            used_col.remove(col)
            used_diag.remove(diag)
            used_anti.remove(anti)

    place(0)
    return count
```

## Follow-ups

How would you return one board, not only the count?

What changes if two queens may share a diagonal as long as a third piece blocks the line?
