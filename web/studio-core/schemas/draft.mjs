export const DRAFT_KEYS = Object.freeze([
  "schemaVersion",
  "exerciseId",
  "exerciseVersion",
  "revision",
  "nodes",
  "edges",
  "view",
  "assumptions",
  "decision",
]);

export const NODE_KEYS = Object.freeze(["id", "type", "label", "config"]);
export const EDGE_KEYS = Object.freeze(["id", "from", "to", "operation"]);
export const EDGE_OPTIONAL_KEYS = Object.freeze(["traffic"]);
export const VIEW_KEYS = Object.freeze(["positions", "viewport", "groups", "notes"]);
export const VIEWPORT_KEYS = Object.freeze(["x", "y", "zoom"]);
export const GROUP_KEYS = Object.freeze(["id", "label", "nodeIds"]);
export const NOTE_KEYS = Object.freeze(["id", "text"]);
export const NOTE_OPTIONAL_KEYS = Object.freeze(["x", "y"]);

// Traffic is typed on the edge. It is not read from a label.
export const TRAFFIC_CLASSES = Object.freeze(["urgent", "bulk"]);
