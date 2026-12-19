import heapq


def short_codes(symbols: list[tuple[str, int]]) -> int:
    if not symbols:
        raise ValueError("empty")
    seen: set[str] = set()
    weights: list[int] = []
    for pair in symbols:
        if not isinstance(pair, (list, tuple)) or len(pair) != 2:
            raise ValueError("a symbol needs a frequency")
        symbol, freq = pair
        if not isinstance(symbol, str) or symbol in seen:
            raise ValueError("symbol")
        if type(freq) is not int or freq < 1:
            raise ValueError("frequency")
        seen.add(symbol)
        weights.append(freq)
    if len(weights) == 1:
        return 0
    heapq.heapify(weights)
    cost = 0
    while len(weights) > 1:
        left = heapq.heappop(weights)
        right = heapq.heappop(weights)
        merged = left + right
        # The merged weight is the cost of the new parent. Each leaf pays it once per ancestor.
        cost += merged
        heapq.heappush(weights, merged)
    return cost
