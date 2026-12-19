import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);

const { Node, flatTree, readFlat } = kata;

function same(left, right) {
  if (left === null || right === null) {
    return left === null && right === null;
  }
  return left.value === right.value && same(left.left, right.left) && same(left.right, right.right);
}

test("examples", () => {
  assert.equal(flatTree(null), "");
  assert.equal(readFlat(""), null);
  const tree = new Node(1, new Node(2), new Node(3));
  assert.equal(flatTree(tree), "1,2,#,#,3,#,#");
  assert.equal(same(readFlat("1,2,#,#,3,#,#"), tree), true);
  assert.equal(flatTree(new Node(-2, null, new Node(4))), "-2,#,4,#,#");
});

test("round trip and rejects", () => {
  const tree = new Node(4, new Node(5), null);
  assert.equal(same(readFlat(flatTree(tree)), tree), true);
  for (const text of ["1,2", "1,#,#,#", "#", "nope", "1,#"]) {
    assert.throws(() => readFlat(text), Error);
  }
});
