// Cloud examples are local notes. They are not fields on a draft.
import rawCatalog from "./catalog.json" with { type: "json" };
import { componentRegistry } from "../model/registry.mjs";
import { COMPONENT_GROUPS } from "../schemas/exercise.mjs";
import {
  findUnsafe,
  isPlainObject,
  issue,
  malformed,
  missingKey,
  nonEmptyString,
  unknownKeys,
} from "../model/safety.mjs";

const CATALOG_VERSIONS = Object.freeze([1]);
const PROVIDERS = Object.freeze(["AWS", "Google Cloud", "Azure"]);
const MISSING_NOTE = "No direct equivalent.";
const REVIEW_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;
const CATALOG_KEYS = new Set(["catalogVersion", "relationships", "entries"]);
const RELATIONSHIP_KEYS = new Set(["name", "summary", "type", "accepts", "produces"]);
const ENTRY_KEYS = new Set(["key", "tradeoffs", "roles", "examples"]);
const ROLE_KEYS = new Set(["role", "summary"]);
const EXAMPLE_KEYS = new Set(["provider", "service", "link", "caveat", "reviewed", "note"]);
const RELATIONSHIP_NAME = /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/;
const TYPE_LABELS = Object.freeze({
  "cdn": "CDN",
  "search-index": "Search index",
  "stream": "Event stream",
  "replica": "Read replica",
  "geo-index": "Geospatial index",
  api: "API",
  "load-balancer": "Load balancer",
  "object-store": "Object store",
  "event-bus": "Event bus",
  "external-provider": "External provider",
});
const GROUP_LABELS = Object.freeze({
  entry: "Entry",
  processing: "Processing",
  storage: "Storage",
  delivery: "Delivery",
});

function labelFor(key) {
  if (Object.hasOwn(TYPE_LABELS, key)) return TYPE_LABELS[key];
  return key.charAt(0).toUpperCase() + key.slice(1);
}

function reviewDate(value) {
  if (typeof value !== "string") return false;
  const match = REVIEW_DATE.exec(value);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

function linkOk(value) {
  if (typeof value !== "string" || value !== value.trim()) return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.username === "" && url.password === "" && url.hostname !== "";
  } catch {
    return false;
  }
}

function checkExample(example, path, errors) {
  if (!isPlainObject(example)) {
    errors.push(issue("malformed", path, "A provider example must be an object."));
    return null;
  }
  unknownKeys(example, EXAMPLE_KEYS, path, errors);
  if (!Object.hasOwn(example, "service") || !Object.hasOwn(example, "link")) {
    errors.push(issue("malformed", path, "A provider example stores service and link, using null when there is no equivalent."));
    return null;
  }
  if (!PROVIDERS.includes(example.provider)) {
    errors.push(issue("malformed", `${path}.provider`, `Provider must be one of ${PROVIDERS.join(", ")}.`));
  }
  const serviceMissing = example.service === null;
  const linkMissing = example.link === null;
  if (serviceMissing !== linkMissing) {
    errors.push(issue("malformed", path, "A missing equivalent omits both the service and the link."));
  }
  const named = !serviceMissing && !linkMissing;
  if (named) {
    if (typeof example.service !== "string" || example.service.trim() === "") {
      errors.push(issue("malformed", `${path}.service`, "A provider match needs a service name."));
    } else if (example.service === MISSING_NOTE) {
      errors.push(issue("malformed", `${path}.service`, "A missing equivalent is a note, not a service name."));
    }
    if (!linkOk(example.link)) {
      errors.push(issue("malformed", `${path}.link`, "A provider match needs an https link with no credentials."));
    }
    if (Object.hasOwn(example, "note")) {
      errors.push(issue("malformed", `${path}.note`, "A named service cannot also be a missing equivalent."));
    }
  } else if (serviceMissing && linkMissing) {
    if (example.note !== MISSING_NOTE) {
      errors.push(issue("malformed", `${path}.note`, `A missing equivalent must say "${MISSING_NOTE}".`));
    }
  }
  nonEmptyString(example.caveat, `${path}.caveat`, errors, "A provider example needs a caveat.");
  if (!reviewDate(example.reviewed)) {
    errors.push(issue("malformed", `${path}.reviewed`, "A provider example needs a review date (YYYY-MM-DD)."));
  }
  if (!PROVIDERS.includes(example.provider) || !example.caveat || !reviewDate(example.reviewed)) return null;
  if (named) {
    if (typeof example.service !== "string" || example.service === MISSING_NOTE || !linkOk(example.link)) return null;
    if (Object.hasOwn(example, "note")) return null;
    return {
      provider: example.provider,
      service: example.service,
      link: example.link,
      caveat: example.caveat,
      reviewed: example.reviewed,
      note: null,
    };
  }
  if (example.note !== MISSING_NOTE) return null;
  return {
    provider: example.provider,
    service: null,
    link: null,
    caveat: example.caveat,
    reviewed: example.reviewed,
    note: MISSING_NOTE,
  };
}

function groupExamples(examples) {
  return PROVIDERS.map((provider) => {
    const rows = examples.filter((example) => example.provider === provider);
    const missing = rows.find((example) => example.note);
    if (missing) {
      return {
        provider,
        note: missing.note,
        caveat: missing.caveat,
        reviewed: missing.reviewed,
        matches: [],
      };
    }
    return {
      provider,
      note: null,
      caveat: null,
      reviewed: null,
      matches: rows.map((example) => ({
        service: example.service,
        link: example.link,
        caveat: example.caveat,
        reviewed: example.reviewed,
      })),
    };
  });
}

function checkExamples(examples, path, errors) {
  if (!Array.isArray(examples) || examples.length === 0) {
    errors.push(issue("malformed", path, "A component needs provider examples."));
    return [];
  }
  const normalized = [];
  const services = new Set();
  for (let index = 0; index < examples.length; index += 1) {
    const example = checkExample(examples[index], `${path}[${index}]`, errors);
    if (!example) continue;
    if (example.service) {
      const mark = `${example.provider}\0${example.service}`;
      if (services.has(mark)) {
        errors.push(issue("duplicate-id", `${path}[${index}].service`, `${example.provider} lists "${example.service}" more than once.`));
        continue;
      }
      services.add(mark);
    }
    normalized.push(example);
  }
  for (const provider of PROVIDERS) {
    const rows = normalized.filter((example) => example.provider === provider);
    if (rows.length === 0) {
      errors.push(issue("malformed", path, `${provider} context is missing.`));
      continue;
    }
    const notes = rows.filter((example) => example.note);
    if (notes.length > 1) {
      errors.push(issue("malformed", path, `${provider} repeats its missing equivalent.`));
    } else if (notes.length === 1 && rows.length > 1) {
      errors.push(issue("malformed", path, `${provider} cannot list a service and a missing equivalent.`));
    }
  }
  return normalized;
}

function allowedRoles(type) {
  const names = new Set();
  for (const property of type.properties) {
    if (property.name !== "role" || !Array.isArray(property.enum)) continue;
    for (const choice of property.enum) names.add(choice);
  }
  return names;
}

function checkRoles(roles, type, path, errors) {
  if (roles === undefined) return [];
  if (!Array.isArray(roles)) {
    errors.push(issue("malformed", path, "Roles must be a list."));
    return [];
  }
  const allowed = allowedRoles(type);
  const normalized = [];
  const seen = new Set();
  for (let index = 0; index < roles.length; index += 1) {
    const role = roles[index];
    const rolePath = `${path}[${index}]`;
    if (!isPlainObject(role)) {
      errors.push(issue("malformed", rolePath, "A role note must be an object."));
      continue;
    }
    unknownKeys(role, ROLE_KEYS, rolePath, errors);
    if (typeof role.role !== "string" || !allowed.has(role.role)) {
      errors.push(issue("malformed", `${rolePath}.role`, `Role ${JSON.stringify(role.role)} is not a role on ${type.key}.`));
      continue;
    }
    if (seen.has(role.role)) {
      errors.push(issue("duplicate-id", `${rolePath}.role`, `Role "${role.role}" is repeated on ${type.key}.`));
      continue;
    }
    if (!nonEmptyString(role.summary, `${rolePath}.summary`, errors, "A role note needs a summary.")) continue;
    seen.add(role.role);
    normalized.push({ role: role.role, summary: role.summary });
  }
  return normalized;
}

function checkTradeoffs(tradeoffs, path, errors) {
  if (!Array.isArray(tradeoffs) || tradeoffs.length === 0) {
    errors.push(issue("malformed", path, "A component needs at least one tradeoff."));
    return [];
  }
  const normalized = [];
  for (let index = 0; index < tradeoffs.length; index += 1) {
    if (!nonEmptyString(tradeoffs[index], `${path}[${index}]`, errors, "A tradeoff must be a non-empty string.")) continue;
    normalized.push(tradeoffs[index]);
  }
  return normalized;
}

function checkEntry(entry, index, errors, registry, seenKeys) {
  const path = `entries[${index}]`;
  if (!isPlainObject(entry)) {
    errors.push(issue("malformed", path, "A catalog entry must be an object."));
    return null;
  }
  unknownKeys(entry, ENTRY_KEYS, path, errors);
  const type = registry.types.find((item) => item.key === entry.key);
  if (typeof entry.key !== "string" || !type) {
    errors.push(issue("unknown-type", `${path}.key`, `Component type ${JSON.stringify(entry.key)} is not in the component registry.`));
    return null;
  }
  if (seenKeys.has(entry.key)) {
    errors.push(issue("duplicate-id", `${path}.key`, `Component type "${entry.key}" is already in the catalog.`));
    return null;
  }
  seenKeys.add(entry.key);
  const tradeoffs = checkTradeoffs(entry.tradeoffs, `${path}.tradeoffs`, errors);
  const roles = checkRoles(entry.roles, type, `${path}.roles`, errors);
  const examples = checkExamples(entry.examples, `${path}.examples`, errors);
  if (!Array.isArray(entry.tradeoffs) || !Array.isArray(entry.examples)) return null;
  return { key: entry.key, tradeoffs, roles, examples };
}

function checkRelationship(relationship, index, errors, registry, seenNames) {
  const path = `relationships[${index}]`;
  if (!isPlainObject(relationship)) {
    errors.push(issue("malformed", path, "A relationship must be an object."));
    return null;
  }
  unknownKeys(relationship, RELATIONSHIP_KEYS, path, errors);
  if (typeof relationship.name !== "string" || !RELATIONSHIP_NAME.test(relationship.name)) {
    errors.push(issue("malformed", `${path}.name`, "A relationship name must be a lowercase slug."));
    return null;
  }
  if (registry.types.some((type) => type.key === relationship.name)) {
    errors.push(issue("unknown-type", `${path}.name`, `"${relationship.name}" is a component type, not a relationship.`));
    return null;
  }
  if (seenNames.has(relationship.name)) {
    errors.push(issue("duplicate-id", `${path}.name`, `Relationship "${relationship.name}" is repeated.`));
    return null;
  }
  seenNames.add(relationship.name);
  const type = registry.types.find((item) => item.key === relationship.type);
  if (!type) {
    errors.push(issue("unknown-type", `${path}.type`, `Relationship "${relationship.name}" must name a component type.`));
    return null;
  }
  if (typeof relationship.accepts !== "string" || !type.accepts.includes(relationship.accepts)) {
    errors.push(issue("operation", `${path}.accepts`, `${type.key} does not accept "${String(relationship.accepts)}".`));
  }
  if (typeof relationship.produces !== "string" || !type.produces.includes(relationship.produces)) {
    errors.push(issue("operation", `${path}.produces`, `${type.key} does not produce "${String(relationship.produces)}".`));
  }
  if (!nonEmptyString(relationship.summary, `${path}.summary`, errors, "A relationship needs a summary.")) return null;
  if (!type.accepts.includes(relationship.accepts) || !type.produces.includes(relationship.produces)) return null;
  return {
    name: relationship.name,
    summary: relationship.summary,
    type: relationship.type,
    accepts: relationship.accepts,
    produces: relationship.produces,
  };
}

function sectionsOf(entries, relationships, registry) {
  const byKey = new Map(entries.map((entry) => [entry.key, entry]));
  return COMPONENT_GROUPS.map((id) => {
    const label = GROUP_LABELS[id];
    if (!label) throw new Error(`Component group "${id}" has no label.`);
    const types = [];
    for (const type of registry.types) {
      if (type.group !== id) continue;
      const entry = byKey.get(type.key);
      types.push({
        key: type.key,
        label: labelFor(type.key),
        purpose: type.description,
        tradeoffs: entry.tradeoffs,
        roles: entry.roles,
        relationships: relationships
          .filter((relationship) => relationship.type === type.key)
          .map((relationship) => ({ name: relationship.name, summary: relationship.summary })),
        providers: groupExamples(entry.examples),
      });
    }
    return { id, label, types };
  });
}

export function parseCatalog(input, registry = componentRegistry()) {
  const errors = [];
  findUnsafe(input, "", errors, 0);
  if (errors.length) return malformed(errors);
  if (!isPlainObject(input)) {
    return malformed([issue("malformed", "", "A component catalog must be a JSON object.")]);
  }
  if (!registry || !Array.isArray(registry.types)) {
    return malformed([issue("malformed", "", "Catalog parsing needs the component registry.")]);
  }
  unknownKeys(input, CATALOG_KEYS, "", errors);
  if (!CATALOG_VERSIONS.includes(input.catalogVersion)) {
    errors.push(issue(
      "unknown-version",
      "catalogVersion",
      `Catalog version ${JSON.stringify(input.catalogVersion)} is not supported. Supported versions: ${CATALOG_VERSIONS.join(", ")}.`,
    ));
  }
  if (!Array.isArray(input.relationships)) {
    errors.push(issue("malformed", "relationships", "Relationships must be a list."));
  }
  if (!Array.isArray(input.entries) || input.entries.length === 0) {
    errors.push(issue("malformed", "entries", "A component catalog needs its types."));
  }
  if (errors.length) return malformed(errors);
  const relationships = [];
  const seenNames = new Set();
  for (let index = 0; index < input.relationships.length; index += 1) {
    const relationship = checkRelationship(input.relationships[index], index, errors, registry, seenNames);
    if (relationship) relationships.push(relationship);
  }
  const entries = [];
  const seenKeys = new Set();
  for (let index = 0; index < input.entries.length; index += 1) {
    const entry = checkEntry(input.entries[index], index, errors, registry, seenKeys);
    if (entry) entries.push(entry);
  }
  for (const type of registry.types) {
    if (!seenKeys.has(type.key)) {
      errors.push(issue("malformed", "entries", `Component "${type.key}" has no cloud context.`));
    }
  }
  if (errors.length) return malformed(errors);
  return {
    ok: true,
    status: "valid",
    catalog: {
      catalogVersion: input.catalogVersion,
      relationships,
      entries,
      sections: sectionsOf(entries, relationships, registry),
    },
  };
}

function freezeDeep(value) {
  if (Array.isArray(value)) {
    value.forEach(freezeDeep);
    return Object.freeze(value);
  }
  if (isPlainObject(value)) {
    for (const key of Object.keys(value)) freezeDeep(value[key]);
    return Object.freeze(value);
  }
  return value;
}

const loaded = parseCatalog(rawCatalog);
if (!loaded.ok) {
  throw new Error(loaded.errors.map((error) => error.message).join(" "));
}

const bundled = freezeDeep(loaded.catalog);

export function librarySections() {
  return bundled.sections;
}
