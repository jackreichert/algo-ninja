// Worksheet for relay-cycle. Read prompt.md. Leave walkthrough.md closed until you want the lesson.

export class Relay {
  constructor(value, nxt = null) {
    this.value = value;
    this.next = nxt;
  }
}

export function hasCycle(head) {
  throw new Error("Not implemented");
}
