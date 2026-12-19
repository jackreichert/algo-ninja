// Worksheet for merge-relays. Read prompt.md. Leave walkthrough.md closed until you want the lesson.

export class Relay {
  constructor(value, nxt = null) {
    this.value = value;
    this.next = nxt;
  }
}

export function mergeRelays(left, right) {
  throw new Error("Not implemented");
}
