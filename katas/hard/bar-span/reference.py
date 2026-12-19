def bar_span(heights: list[int]) -> int:
    if any(height < 0 for height in heights):
        raise ValueError("negative height")
    stack: list[int] = []
    best = 0
    for index, height in enumerate(list(heights) + [0]):
        while stack and heights[stack[-1]] > height:
            # Pop on a strictly shorter bar. Equal heights stay, so they join one wider span.
            top = stack.pop()
            left = stack[-1] if stack else -1
            best = max(best, heights[top] * (index - left - 1))
        stack.append(index)
    return best
