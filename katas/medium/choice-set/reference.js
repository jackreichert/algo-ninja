export function choiceSet(values) {
  const nums = values.slice().sort((a, b) => a - b);
  const found = [];
  const path = [];
  const walk = (start) => {
    found.push(path.slice());
    for (let index = start; index < nums.length; index += 1) {
      if (index > start && nums[index] === nums[index - 1]) continue;
      path.push(nums[index]);
      walk(index + 1);
      path.pop();
    }
  };
  walk(0);
  return found;
}
