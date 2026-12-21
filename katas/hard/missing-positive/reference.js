export function missingPositive(values) {
  // Seat k belongs at index k - 1. The first empty seat is the answer.
  const nums = values.slice();
  const length = nums.length;
  for (let index = 0; index < length; index += 1) {
    while (
      nums[index] >= 1 &&
      nums[index] <= length &&
      nums[nums[index] - 1] !== nums[index]
    ) {
      const seat = nums[index] - 1;
      [nums[index], nums[seat]] = [nums[seat], nums[index]];
    }
  }
  for (let index = 0; index < length; index += 1) {
    if (nums[index] !== index + 1) return index + 1;
  }
  return length + 1;
}
