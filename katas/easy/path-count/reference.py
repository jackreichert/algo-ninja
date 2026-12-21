def path_count(rows: int, cols: int) -> int:
    ways = [1] * cols
    for _ in range(1, rows):
        for col in range(1, cols):
            ways[col] += ways[col - 1]
    return ways[-1]
