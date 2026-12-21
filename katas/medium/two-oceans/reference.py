def two_oceans(heights: list[list[int]]) -> list[list[int]]:
    if not heights or not heights[0]:
        return []
    rows = len(heights)
    cols = len(heights[0])

    def reach(starts: list[tuple[int, int]]) -> set[tuple[int, int]]:
        seen = set(starts)
        stack = list(starts)
        while stack:
            row, col = stack.pop()
            for d_row, d_col in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nxt_row = row + d_row
                nxt_col = col + d_col
                if not (0 <= nxt_row < rows and 0 <= nxt_col < cols):
                    continue
                if (nxt_row, nxt_col) in seen:
                    continue
                if heights[nxt_row][nxt_col] < heights[row][col]:
                    continue
                seen.add((nxt_row, nxt_col))
                stack.append((nxt_row, nxt_col))
        return seen

    pacific: list[tuple[int, int]] = []
    atlantic: list[tuple[int, int]] = []
    for row in range(rows):
        pacific.append((row, 0))
        atlantic.append((row, cols - 1))
    for col in range(cols):
        pacific.append((0, col))
        atlantic.append((rows - 1, col))
    both = reach(pacific) & reach(atlantic)
    return sorted([row, col] for row, col in both)
