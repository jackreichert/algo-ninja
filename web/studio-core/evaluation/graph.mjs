import { LIMITS } from "../schemas/limits.mjs";
import { TRAFFIC_CLASSES } from "../schemas/draft.mjs";
import { SUPPORTED_EXERCISE_VERSIONS, SUPPORTED_SCHEMA_VERSIONS } from "../schemas/versions.mjs";
import { componentType, knownOperation, operationAllowed } from "../model/registry.mjs";
import {
  checkNodeId,
  checkSlug,
  claimId,
  isPlainObject,
  isSafeIntegerAtLeast,
  issue,
  supportedVersion,
  unknownKeys,
} from "../model/safety.mjs";

const GRAPH_KEYS = new Set([
  "exerciseId",
  "exerciseVersion",
  "nodes",
  "edges",
  "schemaVersion",
  "revision",
  "view",
  "assumptions",
  "decision",
]);
const NODE_KEYS = new Set(["id", "type", "label", "config"]);
const EDGE_KEYS = new Set(["id", "from", "to", "operation", "traffic"]);
const TRAFFIC = new Set(TRAFFIC_CLASSES);

export function compareText(left, right) {
  if (left < right) return -1;
  if (left > right) return 1;
  return 0;
}

export function evidenceOf(nodes, edges) {
  return {
    nodes: [...new Set(nodes)].sort(compareText),
    edges: [...new Set(edges)].sort(compareText),
  };
}

function versionError(path, value, supported, what) {
  return issue(
    "unknown-version",
    path,
    `${what} ${JSON.stringify(value)} is not supported. Supported versions: ${supported.join(", ")}.`,
  );
}

function copyConfig(config, type, path, errors) {
  if (!isPlainObject(config)) {
    errors.push(issue("malformed", path, "Config must be an object."));
    return null;
  }
  const allowed = new Set(type.properties.map((property) => property.name));
  unknownKeys(config, allowed, path, errors);
  const normalized = {};
  for (const property of type.properties) {
    if (!Object.hasOwn(config, property.name)) continue;
    const value = config[property.name];
    const valuePath = `${path}.${property.name}`;
    if (property.type === "string") {
      if (typeof value !== "string" || !property.enum.includes(value)) {
        errors.push(issue(
          "property-type",
          valuePath,
          `Property "${property.name}" on ${type.key} must be one of ${property.enum.join(", ")}.`,
        ));
        continue;
      }
    } else if (!isSafeIntegerAtLeast(value, property.minimum)) {
      errors.push(issue(
        "property-type",
        valuePath,
        `Property "${property.name}" on ${type.key} must be an integer of at least ${property.minimum}.`,
      ));
      continue;
    }
    normalized[property.name] = value;
  }
  return normalized;
}

function normalizeNode(node, index, errors, seen) {
  const path = `nodes[${index}]`;
  if (!isPlainObject(node)) {
    errors.push(issue("malformed", path, "Node must be an object."));
    return null;
  }
  unknownKeys(node, NODE_KEYS, path, errors);
  const idOk = !missingId(node, path, errors) && checkNodeId(node.id, `${path}.id`, errors);
  if (idOk) claimId(seen, node.id, `${path}.id`, errors);
  const type = componentType(node.type);
  if (!type) {
    errors.push(issue("unknown-type", `${path}.type`, `Type ${JSON.stringify(node.type)} is not in the component registry.`));
  }
  const config = type ? copyConfig(node.config, type, `${path}.config`, errors) : null;
  if (!idOk || !type || !config) return null;
  return { id: node.id, type: node.type, config };
}

function missingId(value, path, errors) {
  if (!Object.hasOwn(value, "id")) {
    errors.push(issue("malformed", `${path}.id`, "An id is required."));
    return true;
  }
  return false;
}

function normalizeEdge(edge, index, errors, seen, nodesById) {
  const path = `edges[${index}]`;
  if (!isPlainObject(edge)) {
    errors.push(issue("malformed", path, "Edge must be an object."));
    return null;
  }
  unknownKeys(edge, EDGE_KEYS, path, errors);
  const idOk = !missingId(edge, path, errors) && checkNodeId(edge.id, `${path}.id`, errors);
  if (idOk) claimId(seen, edge.id, `${path}.id`, errors);
  let from = null;
  let to = null;
  for (const end of ["from", "to"]) {
    if (!Object.hasOwn(edge, end)) {
      errors.push(issue("malformed", `${path}.${end}`, `Edge needs a ${end} node.`));
      continue;
    }
    if (!checkNodeId(edge[end], `${path}.${end}`, errors)) continue;
    if (!nodesById.has(edge[end])) {
      errors.push(issue("broken-reference", `${path}.${end}`, `Edge points at missing node "${edge[end]}".`));
      continue;
    }
    if (end === "from") from = edge[end];
    else to = edge[end];
  }
  const source = from ? nodesById.get(from) : null;
  const target = to ? nodesById.get(to) : null;
  if (typeof edge.operation !== "string" || !knownOperation(edge.operation)) {
    errors.push(issue("operation", `${path}.operation`, `Operation ${JSON.stringify(edge.operation)} is not a known operation.`));
  } else if (source && target && !operationAllowed(source.type, target.type, edge.operation)) {
    errors.push(issue(
      "operation",
      `${path}.operation`,
      `Operation "${edge.operation}" is not allowed from ${source.type} to ${target.type}.`,
    ));
  }
  let traffic;
  if (Object.hasOwn(edge, "traffic")) {
    if (!TRAFFIC.has(edge.traffic)) {
      errors.push(issue("property-type", `${path}.traffic`, `Traffic must be one of ${TRAFFIC_CLASSES.join(", ")}.`));
    } else {
      traffic = edge.traffic;
    }
  }
  if (!idOk || !from || !to || typeof edge.operation !== "string" || !knownOperation(edge.operation)) return null;
  const normalized = { id: edge.id, from, to, operation: edge.operation };
  if (traffic) normalized.traffic = traffic;
  return normalized;
}

export function normalizeGraph(input) {
  const errors = [];
  if (!isPlainObject(input)) {
    return { ok: false, errors: [issue("malformed", "", "A semantic graph must be an object.")] };
  }
  unknownKeys(input, GRAPH_KEYS, "", errors);
  checkSlug(input.exerciseId, "exerciseId", errors, "Exercise id");
  if (!supportedVersion(input.exerciseVersion, SUPPORTED_EXERCISE_VERSIONS)) {
    errors.push(versionError("exerciseVersion", input.exerciseVersion, SUPPORTED_EXERCISE_VERSIONS, "Exercise version"));
  }
  if (Object.hasOwn(input, "schemaVersion") && !supportedVersion(input.schemaVersion, SUPPORTED_SCHEMA_VERSIONS)) {
    errors.push(versionError("schemaVersion", input.schemaVersion, SUPPORTED_SCHEMA_VERSIONS, "Schema version"));
  }
  const nodesOk = Array.isArray(input.nodes);
  const edgesOk = Array.isArray(input.edges);
  if (!nodesOk) errors.push(issue("malformed", "nodes", "Nodes must be an array."));
  if (!edgesOk) errors.push(issue("malformed", "edges", "Edges must be an array."));
  if (nodesOk && input.nodes.length > LIMITS.maxNodes) {
    errors.push(issue("limit", "nodes", `Graph has ${input.nodes.length} nodes; the limit is ${LIMITS.maxNodes}.`));
  }
  if (edgesOk && input.edges.length > LIMITS.maxEdges) {
    errors.push(issue("limit", "edges", `Graph has ${input.edges.length} edges; the limit is ${LIMITS.maxEdges}.`));
  }
  const overLimit = (nodesOk && input.nodes.length > LIMITS.maxNodes) || (edgesOk && input.edges.length > LIMITS.maxEdges);
  if (!nodesOk || !edgesOk || overLimit) return { ok: false, errors };

  const seen = new Map();
  const nodes = [];
  for (let index = 0; index < input.nodes.length; index += 1) {
    const node = normalizeNode(input.nodes[index], index, errors, seen);
    if (node) nodes.push(node);
  }
  const nodesById = new Map(nodes.map((node) => [node.id, node]));
  const edges = [];
  for (let index = 0; index < input.edges.length; index += 1) {
    const edge = normalizeEdge(input.edges[index], index, errors, seen, nodesById);
    if (edge) edges.push(edge);
  }
  if (errors.length) return { ok: false, errors };
  return {
    ok: true,
    graph: {
      exerciseId: input.exerciseId,
      exerciseVersion: input.exerciseVersion,
      nodes,
      edges,
    },
  };
}

function pushBucket(map, key, edge) {
  const bucket = map.get(key);
  if (bucket) bucket.push(edge);
  else map.set(key, [edge]);
}

function mergeById(left, right) {
  const merged = [];
  let leftIndex = 0;
  let rightIndex = 0;
  while (leftIndex < left.length && rightIndex < right.length) {
    if (left[leftIndex].id <= right[rightIndex].id) {
      merged.push(left[leftIndex]);
      leftIndex += 1;
    } else {
      merged.push(right[rightIndex]);
      rightIndex += 1;
    }
  }
  while (leftIndex < left.length) {
    merged.push(left[leftIndex]);
    leftIndex += 1;
  }
  while (rightIndex < right.length) {
    merged.push(right[rightIndex]);
    rightIndex += 1;
  }
  return merged;
}

export function indexGraph(graph) {
  const nodesById = new Map(graph.nodes.map((node) => [node.id, node]));
  const outgoing = new Map();
  const byTraffic = new Map();
  const byOperation = new Map();
  const edges = [...graph.edges].sort((left, right) => compareText(left.id, right.id));
  for (const edge of edges) {
    pushBucket(outgoing, edge.from, edge);
    pushBucket(byTraffic, `${edge.from}\0${edge.traffic ?? "untagged"}`, edge);
    pushBucket(byOperation, `${edge.from}\0${edge.operation}`, edge);
  }
  return { nodesById, outgoing, byTraffic, byOperation };
}

function candidateEdges(index, nodeId, trafficClass) {
  if (trafficClass === "open") return index.outgoing.get(nodeId) ?? [];
  return mergeById(
    index.byTraffic.get(`${nodeId}\0${trafficClass}`) ?? [],
    index.byTraffic.get(`${nodeId}\0untagged`) ?? [],
  );
}

function stateKey(nodeId, trafficClass, ruleState) {
  return `${nodeId}\0${trafficClass}\0${ruleState}`;
}

function pathOf(previous, key) {
  const nodes = [];
  const edges = [];
  let cursor = key;
  while (cursor) {
    const step = previous.get(cursor);
    nodes.push(step.nodeId);
    if (step.edgeId) edges.push(step.edgeId);
    cursor = step.prevKey;
  }
  nodes.reverse();
  edges.reverse();
  return { nodes, edges };
}

// One path keeps a single traffic class. The visited key also includes rule
// state, so a cycle ends and a later state can still enter the same node.
export function searchRoutes(index, spec) {
  const queue = [];
  const visited = new Set();
  const previous = new Map();
  const reachedNodes = new Set();
  const reachedEdges = new Set();
  let witnessKey = null;
  let bypassKey = null;

  function enqueue(step) {
    const key = stateKey(step.nodeId, step.trafficClass, step.ruleState);
    if (visited.has(key)) return null;
    visited.add(key);
    previous.set(key, step);
    queue.push(key);
    reachedNodes.add(step.nodeId);
    if (step.edgeId) reachedEdges.add(step.edgeId);
    return key;
  }

  const origins = [...spec.originIds].sort(compareText);
  for (const originId of origins) {
    const node = index.nodesById.get(originId);
    if (!node) continue;
    enqueue({
      nodeId: originId,
      trafficClass: spec.traffic ?? "open",
      ruleState: spec.initialState(node),
      edgeId: null,
      prevKey: null,
    });
  }

  while (queue.length > 0) {
    const key = queue.shift();
    const current = previous.get(key);
    const node = index.nodesById.get(current.nodeId);
    const edges = candidateEdges(index, current.nodeId, current.trafficClass);
    for (const edge of edges) {
      if (edge.traffic && current.trafficClass !== "open" && edge.traffic !== current.trafficClass) continue;
      const nextClass = edge.traffic ?? current.trafficClass;
      const target = index.nodesById.get(edge.to);
      const nextRule = spec.nextState(node, edge, target, current.ruleState);
      if (nextRule == null) continue;
      const arrived = enqueue({
        nodeId: target.id,
        trafficClass: nextClass,
        ruleState: nextRule,
        edgeId: edge.id,
        prevKey: key,
      });
      if (!arrived) continue;
      if (witnessKey == null && spec.isWitness(target, nextRule)) witnessKey = arrived;
      if (bypassKey == null && spec.isBypass(target, nextRule)) bypassKey = arrived;
    }
  }

  return {
    reachedNodes: [...reachedNodes].sort(compareText),
    reachedEdges: [...reachedEdges].sort(compareText),
    witness: witnessKey ? pathOf(previous, witnessKey) : null,
    bypass: bypassKey ? pathOf(previous, bypassKey) : null,
  };
}
