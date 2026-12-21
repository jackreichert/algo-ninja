import {operationPath} from "./operation-path.mjs";
import { componentRegistry, componentType, knownOperation } from "../model/registry.mjs";
import {
  isPlainObject,
  isSafeIntegerAtLeast,
  issue,
  unknownKeys,
} from "../model/safety.mjs";
import { evidenceOf, searchRoutes } from "./graph.mjs";

const PATTERN_NAME = /^[a-z][a-z0-9-]{0,63}$/;
const MAX_DEPTH = 8;
export const SEVERITY = Object.freeze(["Gap", "Needs detail", "Discuss", "Met"]);
const PARAM_KEYS = {
  operationPath: ["routes", "pattern", "minDestinations"],
  anyOf: ["checks", "pattern"],
  boundedFailureRoute: [
    "destinationRole",
    "dispatcherType",
    "failureOperation",
    "from",
    "limitProperty",
    "pattern",
    "traffic",
  ],
  discuss: ["pattern", "topic"],
  aggregateLimit: ["budget", "members", "pattern", "property", "relation", "whenMissing"],
  pathCoverage: ["from", "mode", "pattern", "through", "to", "traffic"],
  recordedEvidence: ["maximum", "node", "pattern", "property"],
  requiresConfig: ["from", "minimum", "node", "pattern", "property", "reaches", "traffic", "whenMissing"],
};

function found(status, explanation, nodes, edges) {
  return { status, explanation, evidence: evidenceOf(nodes, edges) };
}

function routeLabel(traffic) {
  return traffic ? `${traffic} route` : "route";
}

function nodeMatches(node, matcher) {
  if (node.type !== matcher.type) return false;
  const config = matcher.config ?? {};
  for (const name of Object.keys(config)) {
    if (node.config[name] !== config[name]) return false;
  }
  return true;
}

function matchingIds(index, matcher) {
  const ids = [];
  for (const node of index.nodesById.values()) {
    if (nodeMatches(node, matcher)) ids.push(node.id);
  }
  return ids;
}

function defaultOriginIds(index) {
  const ids = [];
  for (const node of index.nodesById.values()) {
    const type = componentType(node.type);
    if (type && (type.group === "entry" || node.type === "scheduler")) ids.push(node.id);
  }
  return ids;
}

function knownRole(value) {
  for (const type of componentRegistry().types) {
    const role = type.properties.find((property) => property.name === "role");
    if (role && role.enum.includes(value)) return true;
  }
  return false;
}

function integerProperty(type, name) {
  return type.properties.find((property) => property.name === name && property.type === "integer") ?? null;
}

function readPattern(params, path, errors) {
  if (!Object.hasOwn(params, "pattern")) return null;
  if (typeof params.pattern !== "string" || !PATTERN_NAME.test(params.pattern)) {
    errors.push(issue("malformed", `${path}.pattern`, "Pattern must be a lowercase slug."));
    return null;
  }
  return params.pattern;
}

function readTraffic(params, path, errors) {
  if (!Object.hasOwn(params, "traffic")) return null;
  if (params.traffic !== "urgent" && params.traffic !== "bulk") {
    errors.push(issue("property-type", `${path}.traffic`, "Traffic must be urgent or bulk."));
    return null;
  }
  return params.traffic;
}

function readMatcher(value, path, errors) {
  if (!isPlainObject(value)) {
    errors.push(issue("malformed", path, "A node matcher must be an object."));
    return null;
  }
  unknownKeys(value, new Set(["type", "config"]), path, errors);
  const type = typeof value.type === "string" ? componentType(value.type) : null;
  if (!type) {
    errors.push(issue("unknown-type", `${path}.type`, `Type ${JSON.stringify(value.type)} is not in the component registry.`));
    return null;
  }
  const config = {};
  if (Object.hasOwn(value, "config")) {
    if (!isPlainObject(value.config)) {
      errors.push(issue("malformed", `${path}.config`, "Matcher config must be an object."));
      return null;
    }
    const allowed = new Set(type.properties.map((property) => property.name));
    unknownKeys(value.config, allowed, `${path}.config`, errors);
    for (const property of type.properties) {
      if (!Object.hasOwn(value.config, property.name)) continue;
      const propertyValue = value.config[property.name];
      const propertyPath = `${path}.config.${property.name}`;
      if (property.type === "string") {
        if (typeof propertyValue !== "string" || !property.enum.includes(propertyValue)) {
          errors.push(issue("property-type", propertyPath, `Property "${property.name}" must be one of ${property.enum.join(", ")}.`));
          continue;
        }
      } else if (!isSafeIntegerAtLeast(propertyValue, property.minimum)) {
        errors.push(issue(
          "property-type",
          propertyPath,
          `Property "${property.name}" must be an integer of at least ${property.minimum}.`,
        ));
        continue;
      }
      config[property.name] = propertyValue;
    }
  }
  return { type: type.key, config };
}

function optionalMatcher(params, key, path, errors) {
  if (!Object.hasOwn(params, key)) return undefined;
  return readMatcher(params[key], `${path}.${key}`, errors);
}

function requiredMatcher(params, key, path, errors) {
  if (!Object.hasOwn(params, key)) {
    errors.push(issue("malformed", `${path}.${key}`, `Params need ${key}.`));
    return null;
  }
  return readMatcher(params[key], `${path}.${key}`, errors);
}

function allowParams(params, name, path, errors) {
  unknownKeys(params, new Set(PARAM_KEYS[name]), path, errors);
}

function walk(index, { originIds, traffic, initialState, nextState, isWitness, isBypass }) {
  return searchRoutes(index, {
    originIds,
    traffic,
    initialState,
    nextState,
    isWitness,
    isBypass: isBypass ?? (() => false),
  });
}

function constantWalk(index, originIds, traffic) {
  return walk(index, {
    originIds,
    traffic,
    initialState() {
      return "seen";
    },
    nextState() {
      return "seen";
    },
    isWitness() {
      return false;
    },
  });
}

function reachesTarget(index, originId, matcher, traffic) {
  const route = constantWalk(index, [originId], traffic);
  return route.reachedNodes.some((id) => nodeMatches(index.nodesById.get(id), matcher));
}

function foldUniversal(parts) {
  let worst = SEVERITY.length - 1;
  for (const part of parts) worst = Math.min(worst, SEVERITY.indexOf(part.status));
  const chosen = parts.filter((part) => SEVERITY.indexOf(part.status) === worst);
  const nodes = [];
  const edges = [];
  for (const part of chosen) {
    nodes.push(...part.evidence.nodes);
    edges.push(...part.evidence.edges);
  }
  return {
    status: chosen[0].status,
    explanation: chosen[0].explanation,
    evidence: evidenceOf(nodes, edges),
  };
}

function foldAny(parts) {
  const preference = ["Met", "Needs detail", "Gap", "Discuss"];
  for (const status of preference) {
    const match = parts.find((part) => part.status === status);
    if (match) return match;
  }
  return parts[0];
}

function positiveLimit(node, property) {
  if (!Object.hasOwn(node.config, property)) return "missing";
  const value = node.config[property];
  if (typeof value === "number" && Number.isSafeInteger(value) && value > 0) return "ok";
  return "invalid";
}

function reachableNodes(index) {
  const reached = constantWalk(index, defaultOriginIds(index), null);
  return {
    nodes: reached.reachedNodes.map((id) => index.nodesById.get(id)),
    edges: reached.reachedEdges,
  };
}

function configuredInteger(node, property) {
  return isSafeIntegerAtLeast(node.config[property], 0);
}

const aggregateLimit = {
  patterns: new Set(),
  validate(params, path, errors) {
    allowParams(params, "aggregateLimit", path, errors);
    if (params.relation !== "sumAtMost" && params.relation !== "notEachFull") {
      errors.push(issue("property-type", `${path}.relation`, 'Relation must be "sumAtMost" or "notEachFull".'));
    }
    const members = requiredMatcher(params, "members", path, errors);
    const budget = requiredMatcher(params, "budget", path, errors);
    if (typeof params.property !== "string" || !/^[A-Za-z][A-Za-z0-9]{0,63}$/.test(params.property)) {
      errors.push(issue("malformed", `${path}.property`, "Property must be an identifier."));
    } else {
      for (const matcher of [members, budget]) {
        if (!matcher) continue;
        const declared = integerProperty(componentType(matcher.type), params.property);
        if (!declared) {
          errors.push(issue(
            "property-type",
            `${path}.property`,
            `Property "${params.property}" is not an integer property of ${matcher.type}.`,
          ));
        }
      }
    }
    if (Object.hasOwn(params, "whenMissing") && params.whenMissing !== "detail" && params.whenMissing !== "gap") {
      errors.push(issue("property-type", `${path}.whenMissing`, 'whenMissing must be "detail" or "gap".'));
    }
  },
  run(params, index) {
    // An entry-type member is not proof that traffic arrives. Start outside the member set.
    const origins = defaultOriginIds(index).filter((id) => !nodeMatches(index.nodesById.get(id), params.members));
    const walked = constantWalk(index, origins, null);
    const reached = {
      nodes: walked.reachedNodes.map((id) => index.nodesById.get(id)),
      edges: walked.reachedEdges,
    };
    const members = reached.nodes.filter((node) => nodeMatches(node, params.members));
    const budgets = reached.nodes.filter((node) => nodeMatches(node, params.budget));
    const seen = [...budgets.map((node) => node.id), ...members.map((node) => node.id)];
    if (budgets.length !== 1 || members.length === 0) {
      return found(
        "Gap",
        "A shared budget and the nodes that draw on it must both be reachable.",
        seen,
        reached.edges,
      );
    }
    const budget = budgets[0];
    // A budget reachable through one gateway cannot cover an isolated peer.
    const detached = members.filter((member) => !reachesTarget(index, member.id, params.budget, null));
    if (detached.length) {
      return found("Gap", "Each gateway needs a path to the shared budget.",
        [budget.id, ...detached.map((member) => member.id)], []);
    }
    const missing = [budget, ...members].filter((node) => !configuredInteger(node, params.property));
    if (missing.length) {
      const status = params.whenMissing === "detail" ? "Needs detail" : "Gap";
      return found(status, "A reachable node does not record the compared integer.", missing.map((node) => node.id), []);
    }
    const ids = [budget.id, ...members.map((node) => node.id)];
    if (params.relation === "sumAtMost") {
      let sum = 0;
      for (const member of members) {
        sum += member.config[params.property];
        if (!Number.isSafeInteger(sum)) {
          return found("Gap", "The summed values exceed the integer range.", ids, []);
        }
      }
      if (sum <= budget.config[params.property]) {
        return found("Met", "The summed values stay within the shared budget.", ids, []);
      }
      return found("Gap", "The summed values exceed the shared budget.", ids, []);
    }
    const copiesFull = members.length >= 2
      && members.every((member) => member.config[params.property] >= budget.config[params.property]);
    if (copiesFull) return found("Gap", "Each node copies the full shared budget.", ids, []);
    return found("Met", "The nodes do not each copy the full shared budget.", ids, []);
  },
};

const anyOf = {
  patterns: new Set(),
  validate(params, path, errors, depth) {
    allowParams(params, "anyOf", path, errors);
    if (!Array.isArray(params.checks) || params.checks.length === 0) {
      errors.push(issue("malformed", `${path}.checks`, "Alternative checks need at least one check."));
      return;
    }
    for (let index = 0; index < params.checks.length; index += 1) {
      const check = params.checks[index];
      const checkPath = `${path}.checks[${index}]`;
      if (!isPlainObject(check)) {
        errors.push(issue("malformed", checkPath, "An alternative check must be an object."));
        continue;
      }
      unknownKeys(check, new Set(["predicate", "params"]), checkPath, errors);
      if (!Object.hasOwn(check, "params")) {
        errors.push(issue("malformed", `${checkPath}.params`, "An alternative check needs params."));
      }
      validatePredicate(check.predicate, check.params, checkPath, errors, depth + 1);
    }
  },
  run(params, index, depth) {
    const parts = params.checks.map((check) => runPredicate(check.predicate, check.params, index, depth + 1));
    return foldAny(parts);
  },
};

const boundedFailureRoute = {
  patterns: new Set(["bounded-retry"]),
  validate(params, path, errors) {
    allowParams(params, "boundedFailureRoute", path, errors);
    if (params.traffic !== "urgent" && params.traffic !== "bulk") {
      errors.push(issue("property-type", `${path}.traffic`, "Traffic must be urgent or bulk."));
    }
    if (typeof params.destinationRole !== "string" || !knownRole(params.destinationRole)) {
      errors.push(issue(
        "property-type",
        `${path}.destinationRole`,
        "Destination role must be a role declared on a component.",
      ));
    }
    const dispatcherType = params.dispatcherType ?? "worker";
    const type = componentType(dispatcherType);
    if (!type) {
      errors.push(issue("unknown-type", `${path}.dispatcherType`, `Type ${JSON.stringify(dispatcherType)} is not in the component registry.`));
    }
    const limitProperty = params.limitProperty ?? "attemptLimit";
    if (type && !integerProperty(type, limitProperty)) {
      errors.push(issue("property-type", `${path}.limitProperty`, `Property "${limitProperty}" is not an integer property of ${dispatcherType}.`));
    }
    const failureOperation = params.failureOperation ?? "fail";
    if (!knownOperation(failureOperation)) {
      errors.push(issue("operation", `${path}.failureOperation`, `Operation ${JSON.stringify(failureOperation)} is not a known operation.`));
    }
    optionalMatcher(params, "from", path, errors);
  },
  run(params, index) {
    const dispatcherType = params.dispatcherType ?? "worker";
    const limitProperty = params.limitProperty ?? "attemptLimit";
    const failureOperation = params.failureOperation ?? "fail";
    const originIds = params.from ? matchingIds(index, params.from) : defaultOriginIds(index);
    const reached = constantWalk(index, originIds, params.traffic);
    const dispatchers = reached.reachedNodes
      .map((id) => index.nodesById.get(id))
      .filter((node) => {
        if (node.type !== dispatcherType) return false;
        return !Object.hasOwn(node.config, "lane") || node.config.lane === params.traffic;
      });
    if (dispatchers.length === 0) {
      return found(
        "Gap",
        `No reachable ${params.traffic} dispatcher is on a route to check.`,
        reached.reachedNodes,
        reached.reachedEdges,
      );
    }
    const parts = dispatchers.map((dispatcher) => {
      const route = walk(index, {
        originIds: [dispatcher.id],
        traffic: params.traffic,
        initialState() {
          return "open";
        },
        nextState(from, edge, to, state) {
          const listed = index.byOperation.get(`${from.id}\0${failureOperation}`) ?? [];
          const fails = listed.some((candidate) => candidate.id === edge.id);
          return fails ? "failed" : state;
        },
        isWitness(node, state) {
          return state === "failed" && node.config.role === params.destinationRole;
        },
      });
      if (!route.witness) {
        return found(
          "Gap",
          `A reachable ${params.traffic} dispatcher has no failure route to the configured destination.`,
          route.reachedNodes,
          route.reachedEdges,
        );
      }
      const limit = positiveLimit(dispatcher, limitProperty);
      if (limit === "missing") {
        return found(
          "Needs detail",
          `A reachable ${params.traffic} dispatcher has a failure route but the attempt limit is not configured.`,
          route.witness.nodes,
          route.witness.edges,
        );
      }
      if (limit !== "ok") {
        return found(
          "Gap",
          `A reachable ${params.traffic} dispatcher has a failure route but the attempt limit is not a positive integer.`,
          route.witness.nodes,
          route.witness.edges,
        );
      }
      return found(
        "Met",
        `Each reachable ${params.traffic} dispatcher has a positive attempt limit and a failure route.`,
        route.witness.nodes,
        route.witness.edges,
      );
    });
    return foldUniversal(parts);
  },
};

const recordedEvidence = {
  patterns: new Set(),
  validate(params, path, errors) {
    allowParams(params, "recordedEvidence", path, errors);
    const matcher = requiredMatcher(params, "node", path, errors);
    if (typeof params.property !== "string" || !/^[A-Za-z][A-Za-z0-9]{0,63}$/.test(params.property)) {
      errors.push(issue("malformed", `${path}.property`, "Property must be an identifier."));
      return;
    }
    const declared = matcher ? componentType(matcher.type).properties.find((property) => property.name === params.property) : null;
    if (matcher && !declared) {
      errors.push(issue("property-type", `${path}.property`, `Property "${params.property}" is not declared on ${matcher.type}.`));
    }
    if (!Object.hasOwn(params, "maximum")) return;
    if (!Number.isSafeInteger(params.maximum)) {
      errors.push(issue("property-type", `${path}.maximum`, "Maximum must be an integer."));
    } else if (declared && declared.type !== "integer") {
      errors.push(issue("property-type", `${path}.maximum`, `Property "${params.property}" is not numeric.`));
    }
  },
  run(params, index) {
    const reached = reachableNodes(index);
    const recorded = reached.nodes
      .filter((node) => nodeMatches(node, params.node))
      .filter((node) => Object.hasOwn(node.config, params.property));
    if (recorded.length === 0) {
      return found("Discuss", "Nothing on the graph records this value, so it stays a discussion.", [], []);
    }
    if (Object.hasOwn(params, "maximum")) {
      const over = recorded.filter((node) => node.config[params.property] > params.maximum);
      if (over.length) {
        return found("Gap", "A recorded value is above the stated maximum.", over.map((node) => node.id), []);
      }
    }
    return found("Met", "The graph records a value for this check.", recorded.map((node) => node.id), []);
  },
};

const discuss = {
  patterns: new Set(["discussion"]),
  validate(params, path, errors) {
    allowParams(params, "discuss", path, errors);
    if (Object.hasOwn(params, "topic")) {
      if (typeof params.topic !== "string" || !PATTERN_NAME.test(params.topic)) {
        errors.push(issue("malformed", `${path}.topic`, "Topic must be a lowercase slug."));
      }
    }
  },
  run(params) {
    const suffix = params.topic ? ` (${params.topic})` : "";
    return found("Discuss", `This check${suffix} is for discussion, not a grade.`, [], []);
  },
};

const pathCoverage = {
  patterns: new Set(["reachability", "protected-route"]),
  validate(params, path, errors) {
    allowParams(params, "pathCoverage", path, errors);
    if (params.mode !== "any" && params.mode !== "all") {
      errors.push(issue("property-type", `${path}.mode`, 'Mode must be "any" or "all".'));
    }
    readTraffic(params, path, errors);
    requiredMatcher(params, "from", path, errors);
    requiredMatcher(params, "to", path, errors);
    if (params.mode === "all" && !Object.hasOwn(params, "through")) {
      errors.push(issue("malformed", `${path}.through`, "An all-routes check needs a through matcher."));
    }
    optionalMatcher(params, "through", path, errors);
  },
  run(params, index) {
    const through = params.through ?? null;
    const traffic = params.traffic ?? null;
    const label = routeLabel(traffic);
    const searched = walk(index, {
      originIds: matchingIds(index, params.from),
      traffic,
      initialState(node) {
        if (through && nodeMatches(node, through)) return "ready";
        return through ? "need" : "ready";
      },
      nextState(from, edge, to, state) {
        if (!through || state === "ready" || nodeMatches(to, through)) return "ready";
        return "need";
      },
      isWitness(node, state) {
        return state === "ready" && nodeMatches(node, params.to);
      },
      isBypass(node, state) {
        return params.mode === "all" && state === "need" && nodeMatches(node, params.to);
      },
    });
    if (params.mode === "all" && searched.bypass) {
      return found(
        "Gap",
        `One ${label} reaches the destination without the required check.`,
        searched.bypass.nodes,
        searched.bypass.edges,
      );
    }
    if (searched.witness) {
      const explanation = params.mode === "any"
        ? `At least one ${label} reaches the destination.`
        : `Every ${label} to the destination passes the required check.`;
      return found("Met", explanation, searched.witness.nodes, searched.witness.edges);
    }
    const explanation = params.mode === "all"
      ? `No ${label} reaches the destination, so there is nothing to protect.`
      : `No ${label} reaches the destination.`;
    return found("Gap", explanation, searched.reachedNodes, searched.reachedEdges);
  },
};

const requiresConfig = {
  patterns: new Set(["declared-property"]),
  validate(params, path, errors) {
    allowParams(params, "requiresConfig", path, errors);
    readTraffic(params, path, errors);
    optionalMatcher(params, "from", path, errors);
    optionalMatcher(params, "reaches", path, errors);
    const matcher = requiredMatcher(params, "node", path, errors);
    if (typeof params.property !== "string" || !/^[A-Za-z][A-Za-z0-9]{0,63}$/.test(params.property)) {
      errors.push(issue("malformed", `${path}.property`, "Property must be an identifier."));
    } else if (matcher) {
      const type = componentType(matcher.type);
      const declared = type.properties.find((property) => property.name === params.property);
      if (!declared) {
        errors.push(issue("property-type", `${path}.property`, `Property "${params.property}" is not declared on ${matcher.type}.`));
      } else if (Object.hasOwn(params, "minimum") && declared.type !== "integer") {
        errors.push(issue("property-type", `${path}.minimum`, `Property "${params.property}" is not numeric.`));
      }
    }
    if (Object.hasOwn(params, "minimum") && !Number.isSafeInteger(params.minimum)) {
      errors.push(issue("property-type", `${path}.minimum`, "Minimum must be an integer."));
    }
    if (Object.hasOwn(params, "whenMissing") && params.whenMissing !== "detail" && params.whenMissing !== "gap") {
      errors.push(issue("property-type", `${path}.whenMissing`, 'whenMissing must be "detail" or "gap".'));
    }
  },
  run(params, index) {
    const originIds = params.from ? matchingIds(index, params.from) : defaultOriginIds(index);
    const reached = constantWalk(index, originIds, params.traffic ?? null);
    const matched = reached.reachedNodes
      .map((id) => index.nodesById.get(id))
      .filter((node) => nodeMatches(node, params.node));
    if (matched.length === 0) {
      return found(
        "Gap",
        "No reachable node matches this configuration check.",
        reached.reachedNodes,
        reached.reachedEdges,
      );
    }
    // A declared value on a node that cannot reach the destination is not enforced.
    const enforced = params.reaches
      ? matched.filter((node) => reachesTarget(index, node.id, params.reaches, params.traffic ?? null))
      : matched;
    if (enforced.length === 0) {
      return found(
        "Gap",
        "A matching node does not reach the required destination, so the setting is not enforced.",
        matched.map((node) => node.id),
        [],
      );
    }
    const whenMissing = params.whenMissing ?? "detail";
    const parts = enforced.map((node) => {
      if (!Object.hasOwn(node.config, params.property)) {
        const status = whenMissing === "gap" ? "Gap" : "Needs detail";
        const explanation = status === "Needs detail"
          ? "A reachable node does not say what value the required property has."
          : "A reachable node is missing the required property, so the check fails.";
        return found(status, explanation, [node.id], []);
      }
      if (Object.hasOwn(params, "minimum") && node.config[params.property] < params.minimum) {
        return found(
          "Gap",
          "A reachable node configures the property below the required minimum.",
          [node.id],
          [],
        );
      }
      return found("Met", "Each reachable node configures the required property.", [node.id], []);
    });
    return foldUniversal(parts);
  },
};

const PREDICATES = new Map([
  ["aggregateLimit", aggregateLimit],
  ["anyOf", anyOf],
  ["boundedFailureRoute", boundedFailureRoute],
  ["discuss", discuss],
  ["pathCoverage", pathCoverage],
  ["recordedEvidence", recordedEvidence],
  ["requiresConfig", requiresConfig],
  ["operationPath", operationPath],
]);

export const PREDICATE_NAMES = Object.freeze([...PREDICATES.keys()]);

export function validatePredicate(name, params, path, errors, depth) {
  if (depth > MAX_DEPTH) {
    errors.push(issue("malformed", path, "Predicate checks are nested too deeply."));
    return;
  }
  const predicate = PREDICATES.get(name);
  if (!predicate) {
    errors.push(issue("unknown-predicate", `${path}.predicate`, `Predicate ${JSON.stringify(name)} is not in the registry.`));
    return;
  }
  if (!isPlainObject(params)) {
    errors.push(issue("malformed", `${path}.params`, "Predicate params must be an object."));
    return;
  }
  const pattern = readPattern(params, `${path}.params`, errors);
  if (errors.some((error) => error.path === `${path}.params.pattern`)) return;
  if (pattern && !predicate.patterns.has(pattern)) {
    allowParams(params, name, `${path}.params`, errors);
    return;
  }
  predicate.validate(params, `${path}.params`, errors, depth);
}

export function runPredicate(name, params, index, depth) {
  const predicate = PREDICATES.get(name);
  if (!predicate || depth > MAX_DEPTH) {
    throw new Error(`Predicate ${JSON.stringify(name)} was not validated.`);
  }
  if (typeof params.pattern === "string" && !predicate.patterns.has(params.pattern)) {
    return found("Discuss", `Pattern "${params.pattern}" is not graded.`, [], []);
  }
  return predicate.run(params, index, depth);
}
