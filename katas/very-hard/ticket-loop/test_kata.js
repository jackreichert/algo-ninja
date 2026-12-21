import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { ticketLoop } = await loadKata(kataDir);

test("examples", () => {
  const tickets = [["JFK", "SFO"], ["JFK", "ATL"], ["SFO", "ATL"], ["ATL", "JFK"], ["ATL", "SFO"]];
  assert.deepEqual(ticketLoop(tickets), ["JFK", "ATL", "JFK", "SFO", "ATL", "SFO"]);
  assert.deepEqual(tickets, [["JFK", "SFO"], ["JFK", "ATL"], ["SFO", "ATL"], ["ATL", "JFK"], ["ATL", "SFO"]]);
});

test("examples_1", () => {
  assert.deepEqual(ticketLoop([["MUC", "LHR"], ["JFK", "MUC"], ["SFO", "SJC"], ["LHR", "SFO"]]), ["JFK", "MUC", "LHR", "SFO", "SJC"]);
});

test("edges_1", () => {
  assert.deepEqual(ticketLoop([["JFK", "A"]]), ["JFK", "A"]);
});

test("edges_2", () => {
  assert.deepEqual(ticketLoop([["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]]), ["JFK", "NRT", "JFK", "KUL"]);
});

test("test_public_example_2", () => {
  assert.deepEqual(ticketLoop([["JFK", "SFO"], ["JFK", "ATL"], ["SFO", "ATL"], ["ATL", "JFK"], ["ATL", "SFO"]]), ["JFK", "ATL", "JFK", "SFO", "ATL", "SFO"]);
});
