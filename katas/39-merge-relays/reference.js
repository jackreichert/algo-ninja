export class Relay {
  constructor(value, nxt = null) {
    this.value = value;
    this.next = nxt;
  }
}

export function mergeRelays(left, right) {
  const dummy = new Relay(0);
  let tail = dummy;
  while (left !== null && right !== null) {
    // Equal heads take the node from the left chain.
    if (left.value <= right.value) {
      tail.next = left;
      left = left.next;
    } else {
      tail.next = right;
      right = right.next;
    }
    tail = tail.next;
  }
  tail.next = left !== null ? left : right;
  return dummy.next;
}
