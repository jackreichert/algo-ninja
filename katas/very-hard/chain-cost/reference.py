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
