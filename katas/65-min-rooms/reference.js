class MinHeap {
  constructor(compare) {
    this._data = [];
    this._compare = compare;
  }

  get length() {
    return this._data.length;
  }

  peek() {
    return this._data[0];
  }

  push(value) {
    const data = this._data;
    data.push(value);
    let index = data.length - 1;
    while (index > 0) {
      const parent = (index - 1) >> 1;
      if (this._compare(data[index], data[parent]) >= 0) {
        break;
      }
      const swap = data[index];
      data[index] = data[parent];
      data[parent] = swap;
      index = parent;
    }
  }

  pop() {
    const data = this._data;
    const top = data[0];
    const last = data.pop();
    if (data.length > 0) {
      data[0] = last;
      let index = 0;
      while (true) {
        let smallest = index;
        const left = index * 2 + 1;
        const right = left + 1;
        if (left < data.length && this._compare(data[left], data[smallest]) < 0) {
          smallest = left;
        }
        if (right < data.length && this._compare(data[right], data[smallest]) < 0) {
          smallest = right;
        }
        if (smallest === index) {
          break;
        }
        const swap = data[index];
        data[index] = data[smallest];
        data[smallest] = swap;
        index = smallest;
      }
    }
    return top;
  }
}

function compareNumbers(left, right) {
  if (left < right) {
    return -1;
  }
  if (left > right) {
    return 1;
  }
  return 0;
}

function compareMeetings(left, right) {
  if (left[0] !== right[0]) {
    return left[0] < right[0] ? -1 : 1;
  }
  if (left[1] !== right[1]) {
    return left[1] < right[1] ? -1 : 1;
  }
  return 0;
}

export function minRooms(meetings) {
  for (const [start, end] of meetings) {
    if (end < start) {
      throw new Error("end before start");
    }
  }
  if (meetings.length === 0) {
    return 0;
  }
  const ordered = meetings.slice().sort(compareMeetings);
  const openEnds = new MinHeap(compareNumbers);
  let rooms = 0;
  for (const [start, end] of ordered) {
    // A meeting that ends when the next one starts has already freed the room.
    while (openEnds.length > 0 && openEnds.peek() <= start) {
      openEnds.pop();
    }
    openEnds.push(end);
    rooms = Math.max(rooms, openEnds.length);
  }
  return rooms;
}
