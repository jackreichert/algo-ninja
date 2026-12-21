export function fourSum(values, target) {
  const nums = values.slice().sort((a, b) => a - b);
  const found = [];
  const size = nums.length;
  for (let i = 0; i < size; i += 1) {
    if (i > 0 && nums[i] === nums[i - 1]) continue;
    for (let j = i + 1; j < size; j += 1) {
      if (j > i + 1 && nums[j] === nums[j - 1]) continue;
      let left = j + 1;
      let right = size - 1;
      const need = target - nums[i] - nums[j];
      while (left < right) {
        const total = nums[left] + nums[right];
        if (total === need) {
          found.push([nums[i], nums[j], nums[left], nums[right]]);
          left += 1;
          right -= 1;
          while (left < right && nums[left] === nums[left - 1]) left += 1;
          while (left < right && nums[right] === nums[right + 1]) right -= 1;
        } else if (total < need) {
          left += 1;
        } else {
          right -= 1;
        }
      }
    }
  }
  return found;
}
