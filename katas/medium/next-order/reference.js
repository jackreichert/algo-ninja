export function nextOrder(values) {
  // The pivot is the last ascent. The suffix after it is reversed.
  const nums = values.slice();
  let index = nums.length - 2;
  while (index >= 0 && nums[index] >= nums[index + 1]) {
    index -= 1;
  }
  if (index >= 0) {
    let later = nums.length - 1;
    while (nums[later] <= nums[index]) {
      later -= 1;
    }
    [nums[index], nums[later]] = [nums[later], nums[index]];
  }
  let left = index + 1;
  let right = nums.length - 1;
  while (left < right) {
    [nums[left], nums[right]] = [nums[right], nums[left]];
    left += 1;
    right -= 1;
  }
  return nums;
}
