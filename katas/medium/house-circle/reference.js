export function houseCircle(values) {
  // The two ends are neighbors, so solve the line without each end.
  if (!values.length) return 0;
  if (values.length === 1) return values[0];
  function line(houses) {
    let previous = 0;
    let current = 0;
    for (const house of houses) {
      const next = Math.max(current, previous + house);
      previous = current;
      current = next;
    }
    return current;
  }
  return Math.max(line(values.slice(0, -1)), line(values.slice(1)));
}
