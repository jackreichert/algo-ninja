import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);
const { routeCard } = kata;

test("examples_1", () => {
  assert.equal(routeCard("in", ["out"], [["in", "a", "mid"], ["mid", "b", "out"]], "ab"), true);
});

test("examples_2", () => {
  assert.equal(routeCard("in", ["out"], [["in", "a", "mid"], ["mid", "b", "out"]], "a"), false);
});

test("examples_3", () => {
  assert.equal(routeCard("in", ["in"], [], ""), true);
});

test("examples_4", () => {
  assert.equal(routeCard("in", ["out"], [], ""), false);
});

test("examples_5", () => {
  assert.equal(routeCard("in", ["out"], [["in", "a", "out"]], "b"), false);
});

test("examples_6", () => {
  assert.equal(routeCard("in", ["out"], [["in", "a", "out"], ["in", "a", "out"]], "a"), true);
});

test("examples_7", () => {
  assert.equal(routeCard("in", ["out"], [["in", "😀", "out"]], "😀"), true);
});

test("paths_1", () => {
  assert.equal(routeCard("in", ["in"], [["in", "a", "in"]], "aaa"), true);
});

test("paths_2", () => {
  assert.equal(routeCard("in", ["out"], [["in", "a", "mid"]], "ab"), false);
});

test("paths_3", () => {
  assert.equal(routeCard("in", ["in"], [["in", "a", "out"]], "a"), false);
});

test("paths_4", () => {
  assert.equal(routeCard("in", [], [["in", "a", "in"]], ""), false);
});

test("paths_5", () => {
  assert.equal(routeCard("in", [], [], "a"), false);
});

test("paths_6", () => {
  assert.equal(routeCard("in", ["out", "out"], [["in", "a", "out"]], "a"), true);
});

test("paths_7", () => {
  assert.equal(routeCard("In", ["out"], [["in", "a", "out"]], "a"), false);
});

test("paths_8", () => {
  assert.equal(
    routeCard(
      "in",
      ["out"],
      [["in", "a", "mid"], ["mid", "😀", "near"], ["near", "b", "out"]],
      "a😀b",
    ),
    true,
  );
});

test("bad card raises before the marks", () => {
  const unused = [["in", "a", "out"], ["mid", "b", "out"], ["mid", "b", "gone"]];
  assert.throws(() => routeCard("in", ["out"], unused, "a"), Error);
  assert.throws(() => routeCard("in", ["out"], [["in", "a", "out"], ["in", "a", "mid"]], "a"), Error);
  assert.throws(() => routeCard("", ["out"], [], ""), Error);
  assert.throws(() => routeCard("in", [""], [], ""), Error);
  assert.throws(() => routeCard("in", ["out"], [["in", "ab", "out"]], "ab"), Error);
  assert.throws(() => routeCard("in", ["out"], [["in", "", "out"]], ""), Error);
  assert.throws(() => routeCard("in", ["out"], [["in", "😀😀", "out"]], "😀"), Error);
  assert.throws(() => routeCard("in", ["out"], ["in"], "a"), Error);
  assert.throws(() => routeCard("in", ["out"], [["", "a", "out"]], "a"), Error);
  assert.throws(() => routeCard("in", ["out"], [["in", "a", ""]], "a"), Error);
  assert.throws(() => routeCard("in", "out", [], ""), Error);
  assert.throws(() => routeCard("in", ["out"], null, ""), Error);
});

test("leaves the card unchanged", () => {
  const accept = ["out"];
  const moves = [["in", "a", "out"], ["in", "a", "out"]];
  assert.equal(routeCard("in", accept, moves, "a"), true);
  assert.deepEqual(accept, ["out"]);
  assert.deepEqual(moves, [["in", "a", "out"], ["in", "a", "out"]]);
});
