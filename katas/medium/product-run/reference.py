def product_run(values: list[int]) -> int:
    # The low product is kept because the next negative can flip it.
    best = low = high = values[0]
    for value in values[1:]:
        choices = (value, high * value, low * value)
        high = max(choices)
        low = min(choices)
        best = max(best, high)
    return best
