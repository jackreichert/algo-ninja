from collections import Counter


def frequent_alerts(alerts: list[str], k: int) -> list[str]:
    if k < 0:
        raise ValueError("k must be >= 0")
    if k == 0 or not alerts:
        return []
    counts = Counter(alerts)
    ranked = sorted(counts.items(), key=lambda item: (-item[1], item[0]))
    return [name for name, _count in ranked[:k]]
