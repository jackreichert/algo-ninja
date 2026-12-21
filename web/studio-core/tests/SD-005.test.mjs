import assert from "node:assert/strict";
import test from "node:test";

import rubricFixture from "../fixtures/notifications-rubric.json" with { type: "json" };
import { LIMITS, evaluate, FINDING_STATUSES, PREDICATE_NAMES, projectSemantics } from "../model/index.mjs";

function graph(nodes, edges, exerciseId = "sample-flow") {
  return { exerciseId, exerciseVersion: 1, nodes, edges };
}

function node(id, type, config = {}) {
  return { id, type, config };
}

function edge(id, from, to, operation, traffic) {
  const value = { id, from, to, operation };
  if (traffic) value.traffic = traffic;
  return value;
}

function rubric(rules, exerciseId = "sample-flow") {
  return { rubricVersion: 1, exerciseId, rules };
}

function rule(id, predicate, params, onMissing = "What should change?") {
  return { id, requirement: `Check ${id}.`, predicate, params, onMissing };
}

function finding(result, ruleId) {
  return result.findings.find((item) => item.ruleId === ruleId);
}

function coverage(mode, extra = {}) {
  return {
    mode,
    from: { type: "client" },
    to: { type: "external-provider" },
    ...extra,
  };
}

function chainGraph({ sink = true, decoy = false } = {}) {
  const nodes = [
    node("client", "client"),
    node("entry", "api", { role: "ingress" }),
    node("lane", "queue", { lane: "urgent" }),
    node("runner", "worker", { lane: "urgent", attemptLimit: 2 }),
  ];
  const edges = [
    edge("e1", "client", "entry", "call", "urgent"),
    edge("e2", "entry", "lane", "enqueue", "urgent"),
    edge("e3", "lane", "runner", "dequeue", "urgent"),
  ];
  if (sink) {
    nodes.push(node("sink", "external-provider"));
    edges.push(edge("e4", "runner", "sink", "send", "urgent"));
  }
  if (decoy) nodes.push(node("decoy", "queue", { role: "dead-letter" }));
  return graph(nodes, edges);
}

function asDraft(value) {
  return {
    schemaVersion: 1,
    exerciseId: value.exerciseId,
    exerciseVersion: value.exerciseVersion,
    revision: 2,
    nodes: value.nodes.map((item) => ({ ...item, label: "Picture" })),
    edges: value.edges.map((item) => ({ ...item })),
    view: {
      positions: Object.fromEntries(value.nodes.map((item, index) => [item.id, [index * 10, 4]])),
      viewport: { x: 8, y: -3, zoom: 0.7 },
      groups: [],
      notes: [],
    },
    assumptions: ["Layout is not a route."],
    decision: "A different sentence.",
  };
}

function reorder(value) {
  const draft = asDraft(value);
  draft.nodes.reverse();
  draft.edges.reverse();
  for (const item of draft.nodes) item.label = `Moved ${item.id}`;
  draft.view.positions[draft.nodes[0].id] = [900, -40];
  draft.revision = 40;
  return draft;
}

test("predicate names are fixed and findings use the four statuses", () => {
  assert.deepEqual(PREDICATE_NAMES, [
    "aggregateLimit",
    "anyOf",
    "boundedFailureRoute",
    "discuss",
    "pathCoverage",
    "recordedEvidence",
    "requiresConfig",
    "operationPath",
  ]);
  assert.deepEqual(FINDING_STATUSES, ["Met", "Gap", "Needs detail", "Discuss"]);
});

test("a valid urgent chain meets an any-route check and a decoy does not change it", () => {
  const params = coverage("any", { traffic: "urgent" });
  const rules = rubric([rule("one-route", "pathCoverage", params)]);
  const reached = evaluate(chainGraph(), rules);
  assert.equal(reached.ok, true);
  assert.equal(reached.rubricVersion, 1);
  assert.equal(Object.hasOwn(reached, "grade"), false);
  assert.deepEqual(finding(reached, "one-route"), {
    ruleId: "one-route",
    status: "Met",
    explanation: "At least one urgent route reaches the destination.",
    followUp: "",
    evidenceIds: {
      nodes: ["client", "entry", "lane", "runner", "sink"],
      edges: ["e1", "e2", "e3", "e4"],
    },
  });

  const withDecoy = evaluate(chainGraph({ decoy: true }), rules);
  assert.deepEqual(withDecoy, reached);
  assert.equal(JSON.stringify(withDecoy).includes("decoy"), false);
});

test("a missing sink is a gap and a disconnected queue is not a destination", () => {
  const params = coverage("any", { traffic: "urgent" });
  const result = evaluate(chainGraph({ sink: false, decoy: true }), rubric([
    rule("one-route", "pathCoverage", params, "Where does the work leave?"),
  ]));
  assert.equal(result.counts.Met, 0);
  assert.deepEqual(finding(result, "one-route"), {
    ruleId: "one-route",
    status: "Gap",
    explanation: "No urgent route reaches the destination.",
    followUp: "Where does the work leave?",
    evidenceIds: {
      nodes: ["client", "entry", "lane", "runner"],
      edges: ["e1", "e2", "e3"],
    },
  });
});

test("an empty set of routes does not pass any-route or every-route checks", () => {
  const source = graph([
    node("client", "client"),
    node("sink", "external-provider"),
    node("decoy", "queue", { role: "dead-letter" }),
  ], []);
  const result = evaluate(source, rubric([
    rule("one-route", "pathCoverage", coverage("any")),
    rule("every-route", "pathCoverage", coverage("all", { through: { type: "service" } })),
  ]));
  assert.equal(result.ok, true);
  assert.equal(finding(result, "one-route").status, "Gap");
  assert.equal(finding(result, "every-route").status, "Gap");
  assert.deepEqual(finding(result, "one-route").evidenceIds, { nodes: ["client"], edges: [] });
  assert.equal(JSON.stringify(result.findings).includes("decoy"), false);
  assert.equal(JSON.stringify(result.findings).includes("sink"), false);
});

test("one protected route can pass while a bypass fails every-route protection", () => {
  const source = graph([
    node("client", "client"),
    node("entry", "api", { role: "ingress" }),
    node("screen", "service"),
    node("sink", "external-provider"),
  ], [
    edge("aVia", "client", "entry", "call"),
    edge("bKept", "entry", "screen", "call"),
    edge("cSend", "screen", "sink", "send"),
    edge("dBypass", "entry", "sink", "send"),
  ]);
  const through = { through: { type: "service" } };
  const result = evaluate(source, rubric([
    rule("one-route", "pathCoverage", coverage("any", through), "Is one checked route enough?"),
    rule("every-route", "pathCoverage", coverage("all", through), "Which route skips the check?"),
  ]));
  assert.deepEqual(result.counts, { Met: 1, Gap: 1, "Needs detail": 0, Discuss: 0 });
  assert.deepEqual(result.findings.map((item) => item.ruleId), ["every-route", "one-route"]);
  assert.equal(finding(result, "one-route").status, "Met");
  assert.deepEqual(finding(result, "one-route").evidenceIds, {
    nodes: ["client", "entry", "screen", "sink"],
    edges: ["aVia", "bKept", "cSend"],
  });
  assert.equal(finding(result, "every-route").status, "Gap");
  assert.equal(finding(result, "every-route").explanation, "One route reaches the destination without the required check.");
  assert.deepEqual(finding(result, "every-route").evidenceIds, {
    nodes: ["client", "entry", "sink"],
    edges: ["aVia", "dBypass"],
  });

  const protectedOnly = graph(source.nodes, source.edges.filter((item) => item.id !== "dBypass"));
  const covered = evaluate(protectedOnly, rubric([
    rule("every-route", "pathCoverage", coverage("all", through)),
  ]));
  assert.equal(finding(covered, "every-route").status, "Met");
  assert.equal(finding(covered, "every-route").explanation, "Every route to the destination passes the required check.");
});

test("a path cannot mix urgent and bulk edges, including across a repeated node", () => {
  const mixed = graph([
    node("client", "client"),
    node("entry", "api", { role: "ingress" }),
    node("mid", "service"),
    node("sink", "external-provider"),
  ], [
    edge("e1", "client", "entry", "call", "urgent"),
    edge("e2", "entry", "mid", "call", "urgent"),
    edge("e3", "mid", "sink", "send", "bulk"),
  ]);
  const mixedResult = evaluate(mixed, rubric([
    rule("one-route", "pathCoverage", coverage("any")),
  ]));
  assert.equal(finding(mixedResult, "one-route").status, "Gap");
  assert.equal(finding(mixedResult, "one-route").evidenceIds.nodes.includes("sink"), false);

  const shared = graph(mixed.nodes, [
    edge("e1", "client", "entry", "call", "urgent"),
    edge("e2", "entry", "mid", "call", "urgent"),
    edge("e3", "mid", "sink", "send"),
  ]);
  const sharedResult = evaluate(shared, rubric([
    rule("one-route", "pathCoverage", coverage("any", { traffic: "urgent" })),
  ]));
  assert.equal(finding(sharedResult, "one-route").status, "Met");
  assert.deepEqual(finding(sharedResult, "one-route").evidenceIds.edges, ["e1", "e2", "e3"]);

  const branched = graph([
    node("entry", "api", { role: "ingress" }),
    node("mid", "service"),
    node("bulkBox", "queue", { lane: "bulk" }),
    node("urgentBox", "queue", { lane: "urgent" }),
  ], [
    edge("aUrgent", "entry", "mid", "call", "urgent"),
    edge("bBulk", "entry", "mid", "call", "bulk"),
    edge("cUrgent", "mid", "urgentBox", "enqueue", "urgent"),
    edge("dBulk", "mid", "bulkBox", "enqueue", "bulk"),
  ]);
  const branchedResult = evaluate(branched, rubric([
    rule("one-route", "pathCoverage", {
      mode: "any",
      from: { type: "api" },
      to: { type: "queue", config: { lane: "bulk" } },
    }),
  ]));
  assert.equal(finding(branchedResult, "one-route").status, "Met");
  assert.deepEqual(finding(branchedResult, "one-route").evidenceIds, {
    nodes: ["bulkBox", "entry", "mid"],
    edges: ["bBulk", "dBulk"],
  });
});

test("bounded failure accepts a limited exit, asks when the limit is missing, and stops on a retry cycle", () => {
  const nodes = [
    node("entry", "api", { role: "ingress" }),
    node("lane", "queue", { lane: "urgent" }),
    node("runner", "worker", { lane: "urgent", attemptLimit: 2 }),
    node("hold", "queue", { role: "dead-letter" }),
    node("decoy", "queue", { role: "dead-letter" }),
  ];
  const edges = [
    edge("in", "entry", "lane", "enqueue", "urgent"),
    edge("out", "lane", "runner", "dequeue", "urgent"),
    edge("loop", "runner", "lane", "fail", "urgent"),
    edge("exit", "runner", "hold", "fail", "urgent"),
  ];
  const params = { traffic: "urgent", destinationRole: "dead-letter" };
  const met = evaluate(graph(nodes, edges), rubric([
    rule("urgent-failure", "boundedFailureRoute", params),
  ]));
  assert.equal(finding(met, "urgent-failure").status, "Met");
  assert.deepEqual(finding(met, "urgent-failure").evidenceIds, {
    nodes: ["hold", "runner"],
    edges: ["exit"],
  });
  assert.equal(JSON.stringify(met).includes("decoy"), false);

  const cycling = evaluate(graph(nodes, edges.filter((item) => item.id !== "exit")), rubric([
    rule("urgent-failure", "boundedFailureRoute", params, "Where does a failed job go?"),
  ]));
  assert.equal(finding(cycling, "urgent-failure").status, "Gap");
  assert.equal(finding(cycling, "urgent-failure").followUp, "Where does a failed job go?");
  assert.deepEqual(finding(cycling, "urgent-failure").evidenceIds.nodes, ["lane", "runner"]);
  assert.ok(finding(cycling, "urgent-failure").evidenceIds.edges.includes("loop"));
  assert.equal(finding(cycling, "urgent-failure").evidenceIds.nodes.includes("decoy"), false);

  const missingLimit = graph(nodes.map((item) => {
    if (item.id !== "runner") return item;
    return node("runner", "worker", { lane: "urgent" });
  }), edges);
  const detail = evaluate(missingLimit, rubric([
    rule("urgent-failure", "boundedFailureRoute", params, "How many attempts are allowed?"),
  ]));
  assert.equal(finding(detail, "urgent-failure").status, "Needs detail");
  assert.equal(finding(detail, "urgent-failure").followUp, "How many attempts are allowed?");
  assert.deepEqual(finding(detail, "urgent-failure").evidenceIds, finding(met, "urgent-failure").evidenceIds);
});

test("a disconnected dispatcher or dead-letter queue is not evidence", () => {
  const connected = [
    node("entry", "api", { role: "ingress" }),
    node("lane", "queue", { lane: "urgent" }),
    node("runner", "worker", { lane: "urgent", attemptLimit: 2 }),
    node("hold", "queue", { role: "dead-letter" }),
  ];
  const edges = [
    edge("in", "entry", "lane", "enqueue", "urgent"),
    edge("out", "lane", "runner", "dequeue", "urgent"),
    edge("exit", "runner", "hold", "fail", "urgent"),
    edge("bulkIn", "entry", "bulkLane", "enqueue", "bulk"),
    edge("bulkOut", "bulkLane", "stray", "dequeue", "bulk"),
  ];
  const nodes = [
    ...connected,
    node("bulkLane", "queue", { lane: "bulk" }),
    node("stray", "worker"),
    node("decoy", "queue", { role: "dead-letter" }),
  ];
  const result = evaluate(graph(nodes, edges), rubric([
    rule("urgent-failure", "boundedFailureRoute", { traffic: "urgent", destinationRole: "dead-letter" }),
  ]));
  assert.equal(finding(result, "urgent-failure").status, "Met");
  assert.equal(JSON.stringify(result.findings).includes("stray"), false);
  assert.equal(JSON.stringify(result.findings).includes("decoy"), false);

  const unreachable = graph([
    node("entry", "api", { role: "ingress" }),
    node("lane", "queue", { lane: "urgent" }),
    node("stray", "worker"),
  ], [
    edge("in", "entry", "lane", "enqueue", "urgent"),
  ]);
  const empty = evaluate(unreachable, rubric([
    rule("urgent-failure", "boundedFailureRoute", { traffic: "urgent", destinationRole: "dead-letter" }),
  ]));
  assert.equal(finding(empty, "urgent-failure").status, "Gap");
  assert.equal(finding(empty, "urgent-failure").evidenceIds.nodes.includes("stray"), false);
});

test("one dispatcher without a failure route fails even when another route is limited", () => {
  const source = graph([
    node("entry", "api", { role: "ingress" }),
    node("lane", "queue", { lane: "urgent" }),
    node("other", "worker", { lane: "urgent", attemptLimit: 2 }),
    node("runner", "worker", { lane: "urgent", attemptLimit: 2 }),
    node("hold", "queue", { role: "dead-letter" }),
  ], [
    edge("in", "entry", "lane", "enqueue", "urgent"),
    edge("bad", "lane", "other", "dequeue", "urgent"),
    edge("good", "lane", "runner", "dequeue", "urgent"),
    edge("exit", "runner", "hold", "fail", "urgent"),
  ]);
  const result = evaluate(source, rubric([
    rule("urgent-failure", "boundedFailureRoute", { traffic: "urgent", destinationRole: "dead-letter" }),
  ]));
  assert.equal(finding(result, "urgent-failure").status, "Gap");
  assert.deepEqual(finding(result, "urgent-failure").evidenceIds.nodes, ["other"]);
  assert.equal(finding(result, "urgent-failure").evidenceIds.nodes.includes("hold"), false);
});

test("the sample failure params grade a synthetic exit and ignore a disconnected queue", () => {
  const nodes = [
    node("entry", "api", { role: "ingress" }),
    node("lane", "queue", { lane: "urgent" }),
    node("runner", "worker", { lane: "urgent", attemptLimit: 3 }),
    node("hold", "queue", { role: "dead-letter" }),
    node("decoy", "queue", { role: "dead-letter" }),
  ];
  const edges = [
    edge("in", "entry", "lane", "enqueue", "urgent"),
    edge("out", "lane", "runner", "dequeue"),
    edge("exit", "runner", "hold", "fail"),
  ];
  const met = evaluate(graph(nodes, edges, "notifications"), rubricFixture);
  assert.equal(met.ok, true);
  assert.equal(finding(met, "urgent-failure").status, "Met");
  assert.equal(finding(met, "urgent-failure").followUp, "");
  assert.equal(JSON.stringify(met.findings).includes("decoy"), false);

  const missing = evaluate(graph(nodes, edges.filter((item) => item.id !== "exit"), "notifications"), rubricFixture);
  assert.equal(finding(missing, "urgent-failure").status, "Gap");
  assert.equal(finding(missing, "urgent-failure").followUp, rubricFixture.rules[0].onMissing);
  assert.equal(finding(missing, "urgent-failure").evidenceIds.nodes.includes("decoy"), false);
});

test("alternative checks pass when one alternative meets and do not hide a missing property", () => {
  const source = chainGraph();
  const metOrGap = evaluate(source, rubric([
    rule("either-route", "anyOf", {
      checks: [
        { predicate: "pathCoverage", params: coverage("any", { traffic: "bulk" }) },
        { predicate: "pathCoverage", params: coverage("any", { traffic: "urgent" }) },
      ],
    }),
  ]));
  assert.equal(finding(metOrGap, "either-route").status, "Met");
  assert.deepEqual(finding(metOrGap, "either-route").evidenceIds.edges, ["e1", "e2", "e3", "e4"]);

  const bothGap = evaluate(chainGraph({ sink: false }), rubric([
    rule("either-route", "anyOf", {
      checks: [
        { predicate: "pathCoverage", params: coverage("any", { traffic: "bulk" }) },
        { predicate: "pathCoverage", params: coverage("any", { traffic: "urgent" }) },
      ],
    }, "Which lane reaches the destination?"),
  ]));
  assert.equal(finding(bothGap, "either-route").status, "Gap");
  assert.equal(finding(bothGap, "either-route").followUp, "Which lane reaches the destination?");

  const clock = graph([node("clock", "scheduler")], []);
  const detail = evaluate(clock, rubric([
    rule("either-setting", "anyOf", {
      checks: [
        {
          predicate: "requiresConfig",
          params: { node: { type: "scheduler" }, property: "reservationPerSecond" },
        },
        { predicate: "pathCoverage", params: coverage("any") },
      ],
    }, "Which reservation is configured?"),
  ]));
  assert.equal(finding(detail, "either-setting").status, "Needs detail");
  assert.deepEqual(finding(detail, "either-setting").evidenceIds, { nodes: ["clock"], edges: [] });
});

test("missing configuration is detail, an explicit shortfall is a gap, and a disconnected value does not count", () => {
  const configured = graph([
    node("entry", "api", { role: "ingress" }),
    node("clock", "scheduler", { reservationPerSecond: 5 }),
  ], []);
  const params = {
    from: { type: "scheduler" },
    node: { type: "scheduler" },
    property: "reservationPerSecond",
    minimum: 5,
  };
  const met = evaluate(configured, rubric([rule("reservation", "requiresConfig", params)]));
  assert.equal(finding(met, "reservation").status, "Met");

  const low = graph([
    node("entry", "api", { role: "ingress" }),
    node("clock", "scheduler", { reservationPerSecond: 4 }),
  ], []);
  const shortfall = evaluate(low, rubric([rule("reservation", "requiresConfig", params)]));
  assert.equal(finding(shortfall, "reservation").status, "Gap");
  assert.match(finding(shortfall, "reservation").explanation, /below the required minimum/);

  const absent = graph([
    node("entry", "api", { role: "ingress" }),
    node("clock", "scheduler"),
  ], []);
  const detail = evaluate(absent, rubric([
    rule("reservation", "requiresConfig", params, "What reservation is enforced?"),
  ]));
  assert.equal(finding(detail, "reservation").status, "Needs detail");
  assert.equal(finding(detail, "reservation").followUp, "What reservation is enforced?");

  const failedAbsence = evaluate(absent, rubric([
    rule("reservation", "requiresConfig", { ...params, whenMissing: "gap" }),
  ]));
  assert.equal(finding(failedAbsence, "reservation").status, "Gap");

  const detached = graph([
    node("entry", "api", { role: "ingress" }),
    node("clock", "scheduler", { reservationPerSecond: 9 }),
  ], []);
  const ignored = evaluate(detached, rubric([
    rule("reservation", "requiresConfig", { ...params, from: { type: "api" } }),
  ]));
  assert.equal(finding(ignored, "reservation").status, "Gap");
  assert.equal(finding(ignored, "reservation").evidenceIds.nodes.includes("clock"), false);
});

test("unsupported patterns and discussion checks are not a pass or a fail", () => {
  const source = chainGraph();
  const result = evaluate(source, rubric([
    rule("one-route", "pathCoverage", coverage("any", { traffic: "urgent" })),
    rule("custom-mesh", "pathCoverage", { pattern: "custom-mesh", mode: "nope" }, "Talk through this pattern."),
    rule("replay", "discuss", { topic: "replay" }, "Who can run it again?"),
  ]));
  assert.deepEqual(result.counts, { Met: 1, Gap: 0, "Needs detail": 0, Discuss: 2 });
  assert.deepEqual(result.findings.map((item) => item.status), ["Discuss", "Discuss", "Met"]);
  assert.equal(finding(result, "custom-mesh").explanation, 'Pattern "custom-mesh" is not graded.');
  assert.equal(finding(result, "custom-mesh").followUp, "Talk through this pattern.");
  assert.deepEqual(finding(result, "custom-mesh").evidenceIds, { nodes: [], edges: [] });
  assert.equal(finding(result, "replay").status, "Discuss");
  assert.equal(finding(result, "replay").explanation, "This check (replay) is for discussion, not a grade.");
  assert.equal(Object.hasOwn(result, "score"), false);
});

test("labels, layout, and input order do not change findings", () => {
  const source = chainGraph({ decoy: true });
  const rules = rubric([
    rule("one-route", "pathCoverage", coverage("any", { traffic: "urgent" })),
    rule("urgent-failure", "boundedFailureRoute", { traffic: "urgent", destinationRole: "dead-letter" }),
  ]);
  const original = evaluate(source, rules);
  const rearranged = evaluate(reorder(source), rules);
  const projected = evaluate(projectSemantics(reorder(source)), rules);
  assert.deepEqual(rearranged, original);
  assert.deepEqual(projected, original);

  const moved = reorder(source);
  moved.nodes[0].label = "Renamed";
  moved.view.positions.sink = [1, 2];
  assert.deepEqual(evaluate(moved, rules), original);
});

test("changing a relevant property changes the finding and renaming does not", () => {
  const rules = rubric([
    rule("urgent-failure", "boundedFailureRoute", { traffic: "urgent", destinationRole: "dead-letter" }),
  ]);
  const source = chainGraph();
  source.nodes.find((item) => item.id === "runner").config = { lane: "urgent", attemptLimit: 2 };
  source.edges.push(edge("exit", "runner", "hold", "fail", "urgent"));
  source.nodes.push(node("hold", "queue", { role: "dead-letter" }));
  const met = evaluate(source, rules);
  assert.equal(finding(met, "urgent-failure").status, "Met");

  const renamed = structuredClone(source);
  renamed.nodes[0].label = "Intake renamed";
  assert.deepEqual(evaluate(renamed, rules), met);

  const unlabeled = structuredClone(source);
  delete unlabeled.nodes.find((item) => item.id === "runner").config.attemptLimit;
  assert.equal(finding(evaluate(unlabeled, rules), "urgent-failure").status, "Needs detail");

  const otherLane = structuredClone(source);
  otherLane.nodes.find((item) => item.id === "runner").config.lane = "bulk";
  assert.equal(finding(evaluate(otherLane, rules), "urgent-failure").status, "Gap");
});

test("unknown predicates, expressions, and bad graphs return no grade", () => {
  let called = false;
  globalThis.trapPredicate = () => {
    called = true;
  };
  try {
    const source = chainGraph();
    const unknown = evaluate(source, rubric([
      rule("trap", "trapPredicate", { code: "process.exit(1)" }),
    ]));
    assert.equal(called, false);
    assert.equal(unknown.ok, false);
    assert.equal(unknown.findings, undefined);
    assert.equal(unknown.counts, undefined);
    assert.equal(unknown.grade, undefined);
    assert.equal(unknown.errors.some((error) => error.code === "unknown-predicate"), true);

    const expression = evaluate(source, rubric([
      rule("bad", "boundedFailureRoute()", { traffic: "urgent", destinationRole: "dead-letter" }),
    ]));
    assert.equal(expression.ok, false);
    assert.equal(expression.findings, undefined);

    const injected = evaluate(source, rubric([
      rule("one-route", "pathCoverage", { ...coverage("any"), expression: "process.exit(1)" }),
    ]));
    assert.equal(injected.ok, false);
    assert.equal(injected.findings, undefined);
    assert.equal(called, false);

    const mismatch = evaluate(source, rubric([
      rule("one-route", "pathCoverage", coverage("any")),
    ], "other-flow"));
    assert.equal(mismatch.ok, false);
    assert.equal(mismatch.errors[0].code, "exercise-mismatch");
    assert.equal(mismatch.findings, undefined);

    const broken = evaluate(null, rubric([]));
    assert.equal(broken.ok, false);
    assert.deepEqual(Object.keys(broken).sort(), ["errors", "ok"]);
  } finally {
    delete globalThis.trapPredicate;
  }
});

test("a graph at the node and edge limits, with cycles, finishes and stays stable", { timeout: 2000 }, () => {
  const nodes = [node("n0", "api", { role: "ingress" })];
  for (let index = 1; index < 99; index += 1) nodes.push(node(`n${index}`, "service"));
  nodes.push(node("n99", "external-provider"));
  const edges = [];
  function add(from, to, operation) {
    edges.push(edge(`e${edges.length}`, from, to, operation));
  }
  add("n0", "n1", "call");
  for (let index = 1; index < 98; index += 1) add(`n${index}`, `n${index + 1}`, "call");
  add("n98", "n99", "send");
  for (let index = 1; index <= 98 && edges.length < LIMITS.maxEdges; index += 1) add(`n${index}`, "n1", "call");
  let from = 1;
  while (edges.length < LIMITS.maxEdges) {
    const to = (from % 98) + 1;
    add(`n${from}`, `n${to}`, "call");
    from = to;
  }
  assert.equal(nodes.length, LIMITS.maxNodes);
  assert.equal(edges.length, LIMITS.maxEdges);

  const rules = rubric([
    rule("one-route", "pathCoverage", { mode: "any", from: { type: "api" }, to: { type: "external-provider" } }),
  ]);
  const source = graph(nodes, edges);
  const first = evaluate(source, rules);
  const reversed = evaluate(graph([...nodes].reverse(), [...edges].reverse()), rules);
  assert.equal(first.ok, true);
  assert.equal(finding(first, "one-route").status, "Met");
  assert.equal(finding(first, "one-route").evidenceIds.nodes.includes("n0"), true);
  assert.equal(finding(first, "one-route").evidenceIds.nodes.includes("n99"), true);
  assert.deepEqual(reversed, first);

  const over = graph(nodes, [...edges, edge("e300", "n1", "n2", "call")]);
  const rejected = evaluate(over, rules);
  assert.equal(rejected.ok, false);
  assert.equal(rejected.findings, undefined);
  assert.equal(rejected.errors.some((error) => error.code === "limit"), true);
});
