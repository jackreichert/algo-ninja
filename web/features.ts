// Keep the keys stable. Vite replaces individual feature reads at build time.
export const registry = {
  progress: {
    description: 'Browser practice progress and searchable accomplishments',
    local: true,
    production: false,
  },
  systemDesign: {
    description: 'System design library, reader and interactive studio',
    local: true,
    production: false,
  },
} as const

export type Feature = keyof typeof registry
type Flags = Readonly<Record<Feature, boolean>>
declare global {
  const __FLAGS__: Flags
  const __LOCAL_PROFILE__: boolean
}

export function resolveFeatures(env: Record<string, string | undefined>) {
  const profile = env.DOJO_PROFILE ?? 'local'
  if (profile !== 'local' && profile !== 'production') throw new Error('Invalid DOJO_PROFILE')
  const flags = {} as Record<Feature, boolean>
  const prefix = 'DOJO_FEATURE_'
  for (const key of Object.keys(env)) {
    if (key.startsWith(prefix) && !Object.hasOwn(registry, key.slice(prefix.length))) {
      throw new Error('Unknown feature override ' + key)
    }
  }
  for (const key of Object.keys(registry) as Feature[]) {
    const override = env[prefix + key]
    if (override !== undefined && override !== 'true' && override !== 'false') {
      throw new Error('Expected true or false for ' + prefix + key)
    }
    flags[key] = override === undefined ? registry[key][profile] : override === 'true'
  }
  return {profile, flags: Object.freeze(flags)}
}
