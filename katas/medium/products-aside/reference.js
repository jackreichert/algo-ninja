export function productsAside(values) {
  const output = Array(values.length).fill(1);
  let left = 1;
  for (let index = 0; index < values.length; index++) {
    const value = values[index];
    output[index] = left;
    left *= value;
  }
  let right = 1;
  for (let index = values.length - 1; index >= 0; index--) {
    const product = output[index] * right;
    // Multiplying a negative number by zero can produce JavaScript's -0.
    output[index] = product === 0 ? 0 : product;
    right *= values[index];
  }
  return output;
}
