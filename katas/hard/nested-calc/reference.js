export function nestedCalc(expr) {
  function parse(index) {
    let total = 0;
    let sign = 1;
    let number = 0;
    while (index < expr.length) {
      const mark = expr[index];
      if (mark >= "0" && mark <= "9") {
        number = number * 10 + (mark.charCodeAt(0) - 48);
        index += 1;
        continue;
      }
      if (mark === "+") {
        total += sign * number;
        number = 0;
        sign = 1;
        index += 1;
        continue;
      }
      if (mark === "-") {
        total += sign * number;
        number = 0;
        sign = -1;
        index += 1;
        continue;
      }
      if (mark === "(") {
        const parsed = parse(index + 1);
        number = parsed[0];
        index = parsed[1];
        continue;
      }
      if (mark === ")") {
        total += sign * number;
        return [total, index + 1];
      }
      index += 1;
    }
    total += sign * number;
    return [total, index];
  }

  return parse(0)[0];
}
