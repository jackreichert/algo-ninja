// Worksheet for recent-cache. Read prompt.md. Leave walkthrough.md closed until you want the lesson.

export class RecentCache {
  constructor(capacity) {
    if (capacity < 1) {
      throw new Error("capacity must be at least 1");
    }
    this.capacity = capacity;
  }

  get(key) {
    throw new Error("Not implemented");
  }

  put(key, value) {
    throw new Error("Not implemented");
  }
}
