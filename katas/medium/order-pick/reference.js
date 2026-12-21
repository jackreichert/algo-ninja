export function orderPick(values, k) {
  const nums = values.slice();
  const target = k - 1;
  const select = (lo, hi) => {
    if (lo === hi) return nums[lo];
    const pivot = nums[(lo + hi) >> 1];
    let lt = lo;
    let index = lo;
    let gt = hi;
    while (index <= gt) {
      if (nums[index] < pivot) {
        [nums[lt], nums[index]] = [nums[index], nums[lt]];
        lt += 1;
        index += 1;
      } else if (nums[index] > pivot) {
        [nums[gt], nums[index]] = [nums[index], nums[gt]];
        gt -= 1;
      } else {
        index += 1;
      }
    }
    if (target < lt) return select(lo, lt - 1);
    if (target > gt) return select(gt + 1, hi);
    return nums[target];
  };
  return select(0, nums.length - 1);
}
