def fair_shares(ratings: list[int]) -> int:
    count = len(ratings)
    if count == 0:
        return 0
    candy = [1] * count
    for index in range(1, count):
        if ratings[index] > ratings[index - 1]:
            candy[index] = candy[index - 1] + 1
    for index in range(count - 2, -1, -1):
        if ratings[index] > ratings[index + 1] and candy[index] <= candy[index + 1]:
            candy[index] = candy[index + 1] + 1
    return sum(candy)
