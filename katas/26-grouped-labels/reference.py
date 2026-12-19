from collections import defaultdict


def grouped_labels(words: list[str]) -> list[list[str]]:
    groups: dict[tuple[str, ...], list[str]] = defaultdict(list)
    order: list[tuple[str, ...]] = []
    for word in words:
        key = tuple(sorted(word))
        if key not in groups:
            order.append(key)
        groups[key].append(word)
    return [groups[key] for key in order]
