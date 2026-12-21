import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import test from "node:test";

import catalog from "../components/catalog.json" with { type: "json" };
import {librarySections, parseCatalog} from "../components/registry.mjs";
import {evaluate} from "../evaluation/index.mjs";
import rubric from "../fixtures/notifications-rubric.json" with { type: "json" };
import {blankDraft, serializeDraft} from "../model/draft.mjs";
import semanticRegistry from "../schemas/registry.json" with { type: "json" };

const TYPE_KEYS = [
  "client",
  "load-balancer",
  "api",
  "cdn",
  "service",
  "worker",
  "scheduler",
  "database",
  "cache",
  "object-store",
  "search-index",
  "replica",
  "geo-index",
  "queue",
  "event-bus",
  "external-provider",
  "stream",
];

const TYPE_LABELS = [
  "Client",
  "Load balancer",
  "API",
  "CDN",
  "Service",
  "Worker",
  "Scheduler",
  "Database",
  "Cache",
  "Object store",
  "Search index",
  "Read replica",
  "Geospatial index",
  "Queue",
  "Event bus",
  "External provider",
  "Event stream",
];

function types() {
  return librarySections().flatMap((section) => section.types);
}

function typeNamed(key) {
  const found = types().find((type) => type.key === key);
  assert.ok(found, `missing ${key}`);
  return found;
}

function services(type, provider) {
  const found = type.providers.find((item) => item.provider === provider);
  assert.ok(found, `${type.key} is missing ${provider}`);
  return found;
}

function problems(mutate) {
  const input = structuredClone(catalog);
  mutate(input);
  const result = parseCatalog(input);
  assert.equal(result.ok, false);
  return result.errors;
}

test("covers the seventeen generic types with local provider context", () => {
  const parsed = parseCatalog(catalog);
  assert.equal(parsed.ok, true);
  const found = types();
  assert.deepEqual(found.map((type) => type.key), TYPE_KEYS);
  assert.deepEqual(found.map((type) => type.label), TYPE_LABELS);
  assert.deepEqual(librarySections().map((section) => section.label), [
    "Entry",
    "Processing",
    "Storage",
    "Delivery",
  ]);
  for (const type of found) {
    assert.equal(type.purpose.length > 0, true);
    assert.equal(type.tradeoffs.length > 0, true);
    assert.deepEqual(type.providers.map((provider) => provider.provider), ["AWS", "Google Cloud", "Azure"]);
    for (const provider of type.providers) {
      if (provider.note) {
        assert.equal(provider.note, "No direct equivalent.");
        assert.equal(provider.matches.length, 0);
        assert.equal(typeof provider.caveat, "string");
        assert.match(provider.reviewed, /^\d{4}-\d{2}-\d{2}$/);
        continue;
      }
      assert.equal(provider.matches.length > 0, true);
      for (const match of provider.matches) {
        assert.equal(match.service.length > 0, true);
        assert.notEqual(match.service, "No direct equivalent.");
        assert.match(match.link, /^https:\/\//);
        assert.equal(match.caveat.length > 0, true);
        assert.match(match.reviewed, /^\d{4}-\d{2}-\d{2}$/);
      }
    }
  }
});

test("allows several matches and records a missing equivalent as a note", () => {
  const database = services(typeNamed("database"), "AWS");
  assert.deepEqual(database.matches.map((match) => match.service), ["Amazon RDS", "Amazon DynamoDB"]);
  const queue = services(typeNamed("queue"), "Azure");
  assert.deepEqual(queue.matches.map((match) => match.service), [
    "Azure Service Bus queues",
    "Azure Queue Storage",
  ]);

  for (const key of ["client", "external-provider"]) {
    for (const provider of typeNamed(key).providers) {
      assert.equal(provider.note, "No direct equivalent.");
      assert.equal(provider.matches.length, 0);
      const stored = catalog.entries.find((entry) => entry.key === key).examples
        .filter((example) => example.provider === provider.provider);
      assert.equal(stored.length, 1);
      assert.equal(stored[0].service, null);
      assert.equal(stored[0].link, null);
    }
  }
});

test("rejects invalid provider metadata", () => {
  const missingDate = problems((input) => {
    delete input.entries.find((entry) => entry.key === "queue").examples[0].reviewed;
  });
  assert.ok(missingDate.some((error) => error.path.endsWith("reviewed")));

  const impossibleDay = problems((input) => {
    input.entries.find((entry) => entry.key === "queue").examples[0].reviewed = "2026-02-31";
  });
  assert.ok(impossibleDay.some((error) => error.path.endsWith("reviewed")));

  const fakeService = problems((input) => {
    const example = input.entries.find((entry) => entry.key === "client").examples[0];
    example.service = "No direct equivalent.";
    example.link = "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html";
    delete example.note;
  });
  assert.ok(fakeService.some((error) => error.path.endsWith("service")));

  const namedAndMissing = problems((input) => {
    input.entries.find((entry) => entry.key === "cache").examples[0].note = "No direct equivalent.";
  });
  assert.ok(namedAndMissing.some((error) => error.path.endsWith("note")));

  const insecureLink = problems((input) => {
    input.entries.find((entry) => entry.key === "queue").examples[0].link = "javascript:alert(1)";
  });
  assert.ok(insecureLink.some((error) => error.path.endsWith("link")));

  const droppedProvider = problems((input) => {
    const entry = input.entries.find((item) => item.key === "api");
    entry.examples = entry.examples.filter((example) => example.provider !== "Azure");
  });
  assert.ok(droppedProvider.some((error) => error.message.includes("Azure context is missing.")));

  const outboxType = problems((input) => {
    input.entries.push({
      key: "outbox",
      tradeoffs: ["A second name for a relationship."],
      examples: [],
    });
  });
  assert.ok(outboxType.some((error) => error.path.endsWith("key") && error.message.includes("outbox")));

  const borrowedRole = problems((input) => {
    const client = input.entries.find((entry) => entry.key === "client");
    client.roles = [{role: "dead-letter", summary: "A client is not a queue."}];
  });
  assert.ok(borrowedRole.some((error) => error.path.endsWith("role")));
});

test("a dead-letter role and an outbox are not component types", () => {
  const keys = types().map((type) => type.key);
  assert.equal(keys.includes("dead-letter"), false);
  assert.equal(keys.includes("outbox"), false);
  const queue = typeNamed("queue");
  assert.deepEqual(queue.roles.map((role) => role.role), ["dead-letter"]);
  assert.match(queue.roles[0].summary, /not a new component type/);
  const database = typeNamed("database");
  assert.deepEqual(database.relationships.map((relationship) => relationship.name), ["outbox"]);
  assert.match(database.relationships[0].summary, /not a new component type/);
  const parsed = parseCatalog(catalog);
  assert.equal(parsed.catalog.relationships[0].accepts, "write");
  assert.equal(parsed.catalog.relationships[0].produces, "relay");
});

test("reading provider context does not change a draft or its grade", () => {
  const registryText = readFileSync(new URL("../schemas/registry.json", import.meta.url), "utf8");
  assert.equal(registryText.includes("reviewed"), false);
  assert.equal(registryText.includes("docs.aws"), false);
  assert.deepEqual(semanticRegistry.types.map((type) => type.key).sort(), [...TYPE_KEYS].sort());

  const draft = blankDraft();
  draft.nodes.push({id: "n1", type: "queue", label: "Retries", config: {role: "dead-letter"}});
  draft.revision = 1;
  const before = serializeDraft(draft);
  const grade = evaluate(JSON.parse(before), rubric);
  for (const type of types()) {
    for (const provider of type.providers) {
      assert.equal(typeof provider.provider, "string");
      for (const match of provider.matches) assert.equal(typeof match.link, "string");
    }
  }
  const after = serializeDraft(draft);
  assert.equal(after, before);
  assert.equal(after.includes("docs.aws"), false);
  assert.equal(after.includes("No direct equivalent"), false);
  assert.equal(after.includes("reviewed"), false);
  assert.deepEqual(evaluate(JSON.parse(after), rubric), grade);
});
