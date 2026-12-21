export function gasLoop(gas, cost) {
  let total = 0;
  let tank = 0;
  let start = 0;
  for (let index = 0; index < gas.length; index += 1) {
    const delta = gas[index] - cost[index];
    total += delta;
    tank += delta;
    if (tank < 0) {
      start = index + 1;
      tank = 0;
    }
  }
  if (total < 0) {
    return -1;
  }
  return start;
}
