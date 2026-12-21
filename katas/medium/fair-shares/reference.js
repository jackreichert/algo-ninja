export function fairShares(ratings) {
  const count = ratings.length;
  if (count === 0) {
    return 0;
  }
  const candy = Array(count).fill(1);
  for (let index = 1; index < count; index += 1) {
    if (ratings[index] > ratings[index - 1]) {
      candy[index] = candy[index - 1] + 1;
    }
  }
  for (let index = count - 2; index >= 0; index -= 1) {
    if (ratings[index] > ratings[index + 1] && candy[index] <= candy[index + 1]) {
      candy[index] = candy[index + 1] + 1;
    }
  }
  return candy.reduce((sum, value) => sum + value, 0);
}
