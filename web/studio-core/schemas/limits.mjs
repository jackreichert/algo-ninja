// 1 MiB is 2^20 bytes. The import ceiling is the raw file, not a decimal megabyte.
export const LIMITS = Object.freeze({
  maxNodes: 100,
  maxEdges: 300,
  maxImportBytes: 1024 * 1024,
});
