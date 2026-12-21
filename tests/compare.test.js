import assert from "node:assert/strict";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";

import { pairExports } from "../dojo/compare.js";
import { loadKata } from "../dojo/load_kata.js";

test("pairs a call and keeps the sheet result", () => {
  const solution = {
    keep(values) {
      return values;
    },
    sameNode(left, right) {
      return left === right;
    },
    grow(values) {
      const size = values.length;
      values.push(9);
      return size;
    },
  };
  const paired = pairExports(solution, solution);
  const sample = [1, 2];
  assert.equal(paired.keep(sample), sample);
  const node = { value: 1 };
  assert.equal(paired.sameNode(node, node), true);
  assert.equal(paired.grow(sample), 2);
  assert.deepEqual(sample, [1, 2, 9]);
});

test("reports a disagreement and rejects true versus one", () => {
  const paired = pairExports(
    { pick: () => 1, flag: () => true },
    { pick: () => 2, flag: () => 1 },
  );
  assert.throws(() => paired.pick(), /pick disagrees with the reference: 1 vs 2/);
  assert.throws(() => paired.flag(), /flag disagrees with the reference/);
});

test("rethrows the sheet error when both sides throw the same type", () => {
  const paired = pairExports(
    { boom() { throw new Error("sheet"); } },
    { boom() { throw new Error("book"); } },
  );
  assert.throws(() => paired.boom(), { name: "Error", message: "sheet" });
});

test("reports when the two sides do not both return", () => {
  const different = pairExports(
    { boom() { throw new Error("sheet"); } },
    { boom() { throw new TypeError("book"); } },
  );
  assert.throws(() => different.boom(), /boom disagrees with the reference/);
  const onlySheet = pairExports(
    { boom() { throw new Error("sheet"); } },
    { boom(value) { return value; } },
  );
  assert.throws(() => onlySheet.boom(1), /raised Error/);
});

test("a chained service call follows the returned child", () => {
  class Node {
    constructor(value) {
      this._value = value;
      this._left = null;
    }

    left(value) {
      if (this._left !== null) {
        throw new Error("taken");
      }
      const child = new Node(value);
      this._left = child;
      return child;
    }

    values() {
      const found = [];
      if (this._left !== null) {
        found.push(...this._left.values());
      }
      found.push(this._value);
      return found;
    }

    again() {
      return this;
    }
  }
  const { Node: Paired } = pairExports({ Node }, { Node });
  const root = new Paired(1);
  assert.equal(root.again(), root);
  root.left(2).left(4);
  assert.deepEqual(root.values(), [4, 2, 1]);
});

test("service methods follow both instances", () => {
  class SheetBox {
    constructor() {
      this._n = 0;
    }

    add(value) {
      this._n += value;
    }

    total() {
      return this._n;
    }
  }
  class ReferenceBox {
    constructor() {
      this._n = 0;
    }

    add(value) {
      this._n += value;
    }

    total() {
      return this._n + 1;
    }
  }
  const { Box } = pairExports({ Box: SheetBox }, { Box: ReferenceBox });
  const box = new Box();
  box.add(2);
  assert.throws(() => box.total(), /Box\.total disagrees with the reference: 2 vs 3/);
});

test("a data class and relay identity stay on the sheet", () => {
  class SheetRelay {
    constructor(value, nxt = null) {
      this.value = value;
      this.next = nxt;
    }
  }
  class ReferenceRelay {
    constructor(value, nxt = null) {
      this.value = value;
      this.next = nxt;
    }
  }
  SheetRelay.kind = "sheet";
  ReferenceRelay.kind = "reference";
  function unlink(head) {
    const nxt = head.next;
    head.next = null;
    return nxt;
  }
  function loop(Relay) {
    const node = new Relay(1);
    node.next = node;
    return node;
  }
  function chain(Relay) {
    let head = null;
    for (let value = 0; value < 2000; value += 1) {
      head = new Relay(value, head);
    }
    return head;
  }
  const paired = pairExports(
    {
      Relay: SheetRelay,
      unlink,
      loop: () => loop(SheetRelay),
      chain: () => chain(SheetRelay),
    },
    {
      Relay: ReferenceRelay,
      unlink,
      loop: () => loop(ReferenceRelay),
      chain: () => chain(ReferenceRelay),
    },
  );
  assert.equal(paired.Relay.kind, "sheet");
  assert.equal(new paired.Relay(4).value, 4);
  const head = new paired.Relay(1, new paired.Relay(2));
  const second = head.next;
  assert.equal(paired.unlink(head), second);
  assert.equal(head.next, null);
  const looped = paired.loop();
  assert.equal(looped.next, looped);
  assert.equal(paired.chain().value, 1999);
});

test("leaves an iterator for the test and accepts a set in either order", () => {
  const paired = pairExports(
    {
      stream: () => [1, 2, 3][Symbol.iterator](),
      ends: () => new Set([[1, 2], [3, 4]]),
    },
    {
      stream: () => [1, 2, 3][Symbol.iterator](),
      ends: () => new Set([[3, 4], [1, 2]]),
    },
  );
  assert.deepEqual([...paired.stream()], [1, 2, 3]);
  assert.equal(paired.ends().size, 2);
});

test("loadKata pairs only when submit is set", async () => {
  const dir = await mkdtemp(path.join(os.tmpdir(), "dojo-submit-"));
  const previousSubmit = process.env.DOJO_SUBMIT;
  const previousReference = process.env.DOJO_REFERENCE;
  try {
    await writeFile(path.join(dir, "solution.js"), "export function pick() { return 1 }\n");
    await writeFile(path.join(dir, "reference.js"), "export function pick() { return 2 }\n");
    delete process.env.DOJO_REFERENCE;
    delete process.env.DOJO_SUBMIT;
    assert.equal((await loadKata(dir)).pick(), 1);
    process.env.DOJO_SUBMIT = "1";
    await assert.rejects(async () => (await loadKata(dir)).pick(), /pick disagrees with the reference: 1 vs 2/);
    process.env.DOJO_REFERENCE = "1";
    assert.equal((await loadKata(dir)).pick(), 2);
  } finally {
    restoreEnv("DOJO_SUBMIT", previousSubmit);
    restoreEnv("DOJO_REFERENCE", previousReference);
    await rm(dir, { recursive: true, force: true });
  }
});

function restoreEnv(name, value) {
  if (value === undefined) {
    delete process.env[name];
    return;
  }
  process.env[name] = value;
}
