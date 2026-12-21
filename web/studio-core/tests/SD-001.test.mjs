import assert from "node:assert/strict";
import test from "node:test";

import blankCanvas from "../fixtures/blank-canvas.json" with { type: "json" };
import notificationsExercise from "../fixtures/notifications-exercise.json" with { type: "json" };
import planDraft from "../fixtures/notifications-draft.json" with { type: "json" };
import rubricFixture from "../fixtures/notifications-rubric.json" with { type: "json" };
import scenarioFixture from "../fixtures/notifications-scenario.json" with { type: "json" };
import partialDraft from "../fixtures/partial-draft.json" with { type: "json" };
import {
  LIMITS,
  SUPPORTED_RUBRIC_VERSIONS,
  SUPPORTED_SCHEMA_VERSIONS,
  blankDraft,
  componentRegistry,
  parseDraft,
  parseExercise,
  parseRegistry,
  parseRubric,
  parseScenario,
  projectSemantics,
  serializeDraft,
} from "../model/index.mjs";

function clone(value) {
  return structuredClone(value);
}

function codes(result) {
  return result.errors.map((error) => error.code);
}

function graph(nodeCount, edgeCount) {
  const draft = blankDraft();
  draft.revision = 1;
  draft.nodes = [{ id: "n0", type: "load-balancer", label: "", config: {} }];
  for (let index = 1; index < nodeCount; index += 1) {
    draft.nodes.push({ id: `n${index}`, type: "client", label: "", config: {} });
  }
  const sources = Math.max(nodeCount - 1, 1);
  for (let index = 0; index < edgeCount; index += 1) {
    draft.edges.push({
      id: `e${index}`,
      from: `n${(index % sources) + 1}`,
      to: "n0",
      operation: "call",
    });
  }
  return draft;
}

function withDecision(decision) {
  const draft = blankDraft();
  draft.decision = decision;
  return JSON.stringify(draft);
}

test("accepts the plan draft and a blank canvas", () => {
  const plan = parseDraft(planDraft);
  const blank = parseDraft(blankCanvas);
  assert.equal(plan.ok, true);
  assert.equal(plan.status, "valid");
  assert.equal(plan.connectivity, "linked");
  assert.equal(plan.document.schemaVersion, 1);
  assert.equal(plan.document.exerciseId, "notifications");
  assert.equal(plan.document.exerciseVersion, 1);
  assert.equal(plan.document.revision, 3);
  assert.equal(blank.ok, true);
  assert.equal(blank.connectivity, "blank");
  assert.deepEqual(blank.document, blankDraft());
});

test("round-trips assumptions, the learner decision, and a partial design", () => {
  const plan = parseDraft(planDraft);
  plan.document.assumptions = ["Provider acceptance is not the learner decision."];
  plan.document.decision = 'Keep the call: "do not replace the drawing".';
  const planAgain = parseDraft(serializeDraft(plan.document));
  assert.deepEqual(planAgain.document, plan.document);

  const partial = parseDraft(partialDraft);
  assert.equal(partial.ok, true);
  assert.equal(partial.connectivity, "partial");
  const partialAgain = parseDraft(serializeDraft(partial.document));
  assert.deepEqual(partialAgain.document.assumptions, ["Assumption text survives the round trip."]);
  assert.equal(partialAgain.document.decision, "Learner decision text survives the round trip.");
  assert.equal(partialAgain.document.nodes[2].id, "n3");
  assert.equal(partialAgain.document.view.notes[0].text, "Layout note");
  assert.deepEqual(partialAgain.document, partial.document);
});

test("rename and move keep the semantic projection; a lane change does not", () => {
  const original = projectSemantics(planDraft);
  assert.deepEqual(original, {
    exerciseId: "notifications",
    exerciseVersion: 1,
    nodes: [
      { id: "n1", type: "api", config: { role: "ingress" } },
      { id: "n2", type: "queue", config: { lane: "urgent" } },
    ],
    edges: [
      { id: "e1", from: "n1", to: "n2", operation: "enqueue", traffic: "urgent" },
    ],
  });

  const edited = parseDraft(planDraft).document;
  edited.nodes[0].label = "Renamed intake";
  edited.nodes[1].label = "Renamed queue";
  edited.view.positions.n1 = [900, -20];
  edited.view.positions.n2 = [1, 1];
  edited.view.viewport = { x: 12, y: -4, zoom: 0.5 };
  edited.view.groups = [{ id: "g1", label: "picture", nodeIds: ["n1", "n2"] }];
  edited.view.notes = [{ id: "note1", text: "ignored", x: 3, y: 4 }];
  edited.assumptions = ["Layout notes are not scored."];
  edited.decision = "A different sentence.";
  edited.revision = 99;
  assert.deepEqual(projectSemantics(edited), original);

  const reordered = clone(planDraft);
  reordered.nodes.reverse();
  assert.deepEqual(projectSemantics(reordered), original);

  edited.nodes[1].config.lane = "bulk";
  assert.notDeepEqual(projectSemantics(edited), original);
  assert.equal(projectSemantics(edited).nodes[1].config.lane, "bulk");
});

test("semantic projection omits labels, layout, and cloud examples", () => {
  const projected = JSON.stringify(projectSemantics(planDraft));
  assert.equal(projected.includes("Intake"), false);
  assert.equal(projected.includes("Urgent jobs"), false);
  assert.equal(projected.includes("positions"), false);
  assert.equal(projected.includes("groups"), false);
  assert.equal(projected.includes("notes"), false);
  assert.equal(projected.includes("label"), false);

  const registry = JSON.stringify(componentRegistry());
  assert.equal(/\b(aws|azure|gcp|amazon|google)\b/i.test(registry), false);
  const withExamples = clone(componentRegistry());
  withExamples.types[0].examples = [{ provider: "AWS" }];
  assert.equal(parseRegistry(withExamples).ok, false);

  const embedded = clone(planDraft);
  embedded.nodes[0].examples = [{ provider: "AWS" }];
  const rejected = parseDraft(embedded);
  assert.equal(rejected.ok, false);
  assert.ok(codes(rejected).includes("unknown-key"));
});

test("rejects repeated ids, broken references, and disallowed endpoints", () => {
  const repeatedNodes = clone(planDraft);
  repeatedNodes.nodes.push(clone(planDraft.nodes[0]));
  const nodeIds = parseDraft(repeatedNodes);
  assert.equal(nodeIds.ok, false);
  assert.ok(codes(nodeIds).includes("duplicate-id"));

  const repeatedEdges = clone(planDraft);
  repeatedEdges.edges.push(clone(planDraft.edges[0]));
  assert.ok(codes(parseDraft(repeatedEdges)).includes("duplicate-id"));

  const shared = clone(planDraft);
  shared.edges[0].id = "n1";
  assert.ok(codes(parseDraft(shared)).includes("duplicate-id"));

  const dangling = clone(planDraft);
  dangling.edges[0].to = "missing";
  const broken = parseDraft(dangling);
  assert.equal(broken.ok, false);
  assert.equal(broken.document, undefined);
  assert.ok(codes(broken).includes("broken-reference"));
  assert.match(broken.errors[0].message, /missing/);

  const group = clone(planDraft);
  group.view.groups = [{ id: "g1", label: "orphan", nodeIds: ["missing"] }];
  assert.ok(codes(parseDraft(group)).includes("broken-reference"));

  const position = clone(planDraft);
  position.view.positions.gone = [1, 2];
  assert.ok(codes(parseDraft(position)).includes("broken-reference"));
});

test("rejects unknown types, disallowed operations, and bad property types", () => {
  const unknown = clone(planDraft);
  unknown.nodes[0].type = "lambda";
  assert.ok(codes(parseDraft(unknown)).includes("unknown-type"));

  const operation = clone(planDraft);
  operation.edges[0].operation = "write";
  const denied = parseDraft(operation);
  assert.ok(codes(denied).includes("operation"));
  assert.match(denied.errors.find((error) => error.code === "operation").message, /not allowed/);

  const lane = clone(planDraft);
  lane.nodes[1].config.lane = 1;
  assert.ok(codes(parseDraft(lane)).includes("property-type"));

  const role = clone(planDraft);
  role.nodes[1].config.role = "ingress";
  assert.ok(codes(parseDraft(role)).includes("property-type"));

  const worker = blankDraft();
  worker.nodes = [{ id: "w", type: "worker", label: "", config: { attemptLimit: 0 } }];
  assert.ok(codes(parseDraft(worker)).includes("property-type"));
  worker.nodes[0].config.attemptLimit = 2;
  assert.equal(parseDraft(worker).ok, true);

  const relay = blankDraft();
  relay.nodes = [
    { id: "db", type: "database", label: "", config: {} },
    { id: "jobs", type: "queue", label: "", config: { role: "dead-letter" } },
  ];
  relay.edges = [{ id: "outbox", from: "db", to: "jobs", operation: "relay" }];
  assert.equal(parseDraft(relay).ok, true);
});

test("rejects non-finite coordinates and unknown versions", () => {
  const infinite = clone(planDraft);
  infinite.view.positions.n1 = [Number.POSITIVE_INFINITY, 0];
  assert.ok(codes(parseDraft(infinite)).includes("coordinate"));

  const zoom = clone(planDraft);
  zoom.view.viewport.zoom = 0;
  assert.ok(codes(parseDraft(zoom)).includes("coordinate"));

  const schema = clone(planDraft);
  schema.schemaVersion = 2;
  const schemaResult = parseDraft(schema);
  assert.ok(codes(schemaResult).includes("unknown-version"));
  assert.match(schemaResult.errors.find((error) => error.path === "schemaVersion").message, /not supported/);

  const exercise = clone(planDraft);
  exercise.exerciseVersion = 2;
  assert.ok(codes(parseDraft(exercise)).includes("unknown-version"));

  assert.equal(parseRubric({ ...rubricFixture, rubricVersion: 2 }).ok, false);
  assert.ok(codes(parseRubric({ ...rubricFixture, rubricVersion: 2 })).includes("unknown-version"));
  assert.equal(parseRegistry({ registryVersion: 2, types: [] }).ok, false);
  assert.equal(parseScenario({ ...scenarioFixture, scenarioVersion: 0 }).ok, false);
  assert.equal(parseExercise({ ...notificationsExercise, exerciseVersion: "1" }).ok, false);
});

test("rejects unsafe keys without using them as prototypes", () => {
  const parsed = parseDraft('{"__proto__":{"polluted":true},"schemaVersion":1}');
  assert.equal(parsed.ok, false);
  assert.ok(codes(parsed).includes("unsafe-key"));
  assert.equal(Object.hasOwn({}, "polluted"), false);

  const config = clone(planDraft);
  config.nodes[0].config.constructor = { polluted: true };
  assert.ok(codes(parseDraft(config)).includes("unsafe-key"));

  const named = clone(planDraft);
  named.nodes[0].id = "constructor";
  assert.ok(codes(parseDraft(named)).includes("unsafe-key"));
  assert.equal(Object.hasOwn({}, "polluted"), false);
});

test("accepts the exact node, edge, and byte limits and rejects one past each", () => {
  assert.equal(LIMITS.maxNodes, 100);
  assert.equal(LIMITS.maxEdges, 300);
  assert.equal(LIMITS.maxImportBytes, 1048576);

  const exactGraph = parseDraft(graph(100, 300));
  assert.equal(exactGraph.ok, true);
  assert.equal(exactGraph.document.nodes.length, 100);
  assert.equal(exactGraph.document.edges.length, 300);

  const tooManyNodes = parseDraft(graph(101, 0));
  assert.equal(tooManyNodes.ok, false);
  assert.ok(codes(tooManyNodes).includes("limit"));
  assert.match(tooManyNodes.errors.find((error) => error.path === "nodes").message, /101 nodes/);

  const tooManyEdges = parseDraft(graph(2, 301));
  assert.equal(tooManyEdges.ok, false);
  assert.match(tooManyEdges.errors.find((error) => error.path === "edges").message, /301 edges/);

  const base = Buffer.byteLength(withDecision(""));
  const extra = LIMITS.maxImportBytes - base;
  const exact = withDecision("a".repeat(extra));
  const over = withDecision("a".repeat(extra + 1));
  assert.equal(Buffer.byteLength(exact), LIMITS.maxImportBytes);
  assert.equal(Buffer.byteLength(over), LIMITS.maxImportBytes + 1);
  const imported = parseDraft(exact);
  assert.equal(imported.ok, true);
  const encoded = serializeDraft(imported.document);
  assert.ok(Buffer.byteLength(encoded) <= LIMITS.maxImportBytes);
  assert.equal(parseDraft(encoded).document.decision, "a".repeat(extra));
  const oversized = parseDraft(over);
  assert.equal(oversized.ok, false);
  assert.ok(codes(oversized).includes("limit"));
  assert.match(oversized.errors[0].message, /1048576/);
});

test("distinguishes a malformed file from a valid unfinished design", () => {
  const broken = parseDraft("{");
  assert.equal(broken.ok, false);
  assert.equal(broken.status, "malformed");
  assert.equal(broken.document, undefined);
  assert.ok(codes(broken).includes("malformed"));

  const blank = parseDraft(blankCanvas);
  assert.equal(blank.status, "valid");
  assert.equal(blank.connectivity, "blank");

  const partial = parseDraft(partialDraft);
  assert.equal(partial.status, "valid");
  assert.equal(partial.connectivity, "partial");
  assert.equal(partial.document.nodes.length, 3);
  assert.equal(partial.document.edges.length, 1);
});

test("keeps overlapping node ids independent across exercises", () => {
  const notifications = parseExercise(notificationsExercise);
  const second = parseExercise({
    id: "second-case",
    exerciseVersion: 1,
    title: "Second case",
    allowedTypes: ["api", "queue"],
    requirements: [],
  });
  assert.equal(notifications.ok, true);
  assert.equal(second.ok, true);
  assert.equal(notifications.exercise.id, "notifications");
  assert.notEqual(notifications.exercise.id, second.exercise.id);

  function intake(exerciseId) {
    const draft = blankDraft(exerciseId);
    draft.revision = 1;
    draft.nodes = [{ id: "n1", type: "api", label: "Intake", config: { role: "ingress" } }];
    return draft;
  }

  const left = parseDraft(intake("notifications"), { exercise: notifications.exercise });
  const right = parseDraft(intake("second-case"), { exercise: second.exercise });
  assert.equal(left.ok, true);
  assert.equal(right.ok, true);
  assert.equal(left.document.nodes[0].id, right.document.nodes[0].id);
  left.document.nodes[0].label = "Changed";
  left.document.nodes[0].config.role = "ingress";
  left.document.nodes[0].config.extra = true;
  assert.equal(right.document.nodes[0].label, "Intake");
  assert.equal(right.document.nodes[0].config.extra, undefined);
  notifications.exercise.allowedTypes.push("extra");
  assert.equal(second.exercise.allowedTypes.includes("extra"), false);

  const restricted = parseDraft(intake("second-case"), {
    exercise: { ...second.exercise, allowedTypes: ["queue"] },
  });
  assert.equal(restricted.ok, false);
  assert.ok(codes(restricted).includes("unknown-type"));
});

test("exercise ids are stable slugs and the rubric version is not the draft format", () => {
  const exercise = parseExercise(notificationsExercise);
  assert.equal(exercise.exercise.id, "notifications");
  assert.equal(JSON.stringify(notificationsExercise).includes('"16"'), false);
  assert.equal(Object.hasOwn(exercise.exercise, "schemaVersion"), false);

  const courseNumber = parseDraft({ ...blankDraft(), exerciseId: "16" });
  assert.equal(courseNumber.ok, false);
  assert.match(courseNumber.errors.find((error) => error.path === "exerciseId").message, /course order/);

  const rubric = parseRubric(rubricFixture);
  assert.equal(rubric.ok, true);
  assert.equal(rubric.rubric.rubricVersion, 1);
  assert.equal(Object.hasOwn(rubric.rubric, "schemaVersion"), false);
  assert.notEqual(SUPPORTED_SCHEMA_VERSIONS, SUPPORTED_RUBRIC_VERSIONS);
  assert.deepEqual(projectSemantics(planDraft).exerciseId, "notifications");
  assert.equal(Object.hasOwn(parseDraft(planDraft).document, "rubricVersion"), false);

  const drifted = clone(rubricFixture);
  delete drifted.rubricVersion;
  drifted.schemaVersion = 1;
  const rejected = parseRubric(drifted);
  assert.equal(rejected.ok, false);
  assert.ok(rejected.errors.some((error) => error.path === "rubricVersion"));
  assert.ok(rejected.errors.some((error) => error.path === "schemaVersion"));
  assert.equal(rubric.rubric.rules[0].predicate, "boundedFailureRoute");
  const expression = clone(rubricFixture);
  expression.rules[0].predicate = "boundedFailureRoute()";
  const executed = parseRubric(expression);
  assert.equal(executed.ok, false);
  assert.match(executed.errors.find((error) => error.path === "rules[0].predicate").message, /not an expression/);
});

test("a scenario is optional and is not stored on the draft", () => {
  assert.deepEqual(parseScenario(), { ok: true, status: "valid", scenario: null });
  assert.deepEqual(parseScenario(null), { ok: true, status: "valid", scenario: null });
  const scenario = parseScenario(scenarioFixture);
  assert.equal(scenario.ok, true);
  assert.equal(scenario.scenario.exerciseId, "notifications");
  assert.equal(scenario.scenario.id, "ambiguous-timeout");
  assert.equal(Object.hasOwn(scenario.scenario, "schemaVersion"), false);

  const embedded = clone(planDraft);
  embedded.scenario = scenario.scenario;
  assert.equal(parseDraft(embedded).ok, false);
  assert.equal(parseDraft(planDraft).ok, true);
});

test("does not alias the caller's draft", () => {
  const source = clone(planDraft);
  const parsed = parseDraft(source);
  parsed.document.nodes[0].label = "Inside";
  assert.equal(source.nodes[0].label, "Intake");
  source.nodes[0].label = "Outside";
  source.nodes[0].config.role = "changed";
  assert.equal(parsed.document.nodes[0].label, "Inside");
  assert.equal(parsed.document.nodes[0].config.role, "ingress");
});

test("publishes the seventeen generic types used for validation", () => {
  const keys = componentRegistry().types.map((type) => type.key);
  assert.deepEqual(keys, [
    "client",
    "load-balancer",
    "api",
    "service",
    "worker",
    "scheduler",
    "database",
    "cache",
    "object-store",
    "queue",
    "event-bus",
    "external-provider",
    "cdn",
    "search-index",
    "stream",
    "replica",
    "geo-index",
  ]);
  const queue = componentRegistry().types.find((type) => type.key === "queue");
  assert.deepEqual(queue.produces, ["dequeue", "fail"]);
  assert.ok(queue.accepts.includes("enqueue"));
  assert.equal(queue.properties.some((property) => property.name === "lane"), true);
});
