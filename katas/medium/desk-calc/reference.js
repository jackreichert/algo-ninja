export function deskCalc(expr) {
  const stack = [];
  let number = 0;
  let op = "+";
  const last = expr.length - 1;
  for (let index = 0; index < expr.length; index += 1) {
    const mark = expr[index];
    if (mark >= "0" && mark <= "9") {
      number = number * 10 + (mark.charCodeAt(0) - 48);
    }
    if ("+-*/".includes(mark) || index === last) {
      if (op === "+") {
        stack.push(number);
      } else if (op === "-") {
        stack.push(-number);
      } else if (op === "*") {
        stack.push(stack.pop() * number);
      } else {
        stack.push(Math.trunc(stack.pop() / number));
      }
      op = mark;
      number = 0;
    }
  }
  return stack.reduce((sum, value) => sum + value, 0);
}
