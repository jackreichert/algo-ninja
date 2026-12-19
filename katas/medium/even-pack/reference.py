def even_pack(weights: list[int]) -> bool:
    if any(weight < 0 for weight in weights):
        raise ValueError("negative")
    total = sum(weights)
    if total % 2 == 1:
        return False
    target = total // 2
    possible = {0}
    for weight in weights:
        # Add this weight onto sums that do not yet include it. A new set keeps the reuse out.
        possible |= {item + weight for item in possible if item + weight <= target}
    return target in possible
