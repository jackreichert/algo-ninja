const TYPE_LABELS: Record<string, string> = {
  "cdn": "CDN",
  "search-index": "Search index",
  "stream": "Event stream",
  "replica": "Read replica",
  "geo-index": "Geospatial index",
  api: 'API',
  'load-balancer': 'Load balancer',
  'object-store': 'Object store',
  'event-bus': 'Event bus',
  'external-provider': 'External provider',
}

const GROUP_LABELS: Record<string, string> = {
  entry: 'Entry',
  processing: 'Processing',
  storage: 'Storage',
  delivery: 'Delivery',
}

const PROPERTY_LABELS: Record<string, string> = {
  role: 'Role',
  lane: 'Lane',
  attemptLimit: 'Attempt limit',
  reservationPerSecond: 'Reservation per second',
  budgetPerSecond: 'Budget per second',
  refillPerSecond: 'Refill per second',
  burstTokens: 'Burst tokens',
  measuredMilliseconds: 'Measured milliseconds',
  billingCap: 'Billing cap',
  record: 'Record',
}

export function typeLabel(key: string): string {
  return TYPE_LABELS[key] ?? key.charAt(0).toUpperCase() + key.slice(1)
}

export function groupLabel(key: string): string {
  return GROUP_LABELS[key] ?? key
}

export function propertyLabel(name: string): string {
  return PROPERTY_LABELS[name] ?? name
}

export function componentOption(node: {id: string, label: string}): string {
  return `${node.label} (${node.id})`
}
