def products_aside(values: list[int]) -> list[int]:
    output = [1] * len(values)
    left = 1
    for index, value in enumerate(values):
        output[index] = left
        left *= value
    right = 1
    for index in range(len(values) - 1, -1, -1):
        output[index] *= right
        right *= values[index]
    return output
