export class Relay {
  constructor(value, nxt = null) {
    this.value = value;
    this.next = nxt;
  }
}

export function reverseRelay(head) {
  let previous = null;
  let current = head;
  while (current !== null) {
    const nxt = current.next;
    current.next = previous;
    previous = current;
    current = nxt;
  }
  return previous;
}
