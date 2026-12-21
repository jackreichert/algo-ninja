def filled_rectangle(grid: list[list[str]]) -> int:
    if not grid or not grid[0]:
        return 0

    def histogram(heights: list[int]) -> int:
        # The extra 0 flushes every bar still waiting on the stack.
        stack = [-1]
        best = 0
        extended = [*heights, 0]
        for index, height in enumerate(extended):
            while stack[-1] != -1 and heights[stack[-1]] >= height:
                bar = heights[stack.pop()]
                width = index - stack[-1] - 1
                area = bar * width
                if area > best:
                    best = area
            stack.append(index)
        return best

    cols = len(grid[0])
    heights = [0] * cols
    best = 0
    for row in grid:
        for col in range(cols):
            heights[col] = heights[col] + 1 if row[col] == "1" else 0
        area = histogram(heights)
        if area > best:
            best = area
    return best
