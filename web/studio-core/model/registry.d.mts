export type RegistryProperty = {
  name: string
  type: string
  enum?: readonly string[]
  minimum?: number
}

export type RegistryComponent = {
  key: string
  group: string
  description: string
  properties: readonly RegistryProperty[]
  produces: readonly string[]
  accepts: readonly string[]
}

export type ComponentRegistry = {
  registryVersion: number
  types: readonly RegistryComponent[]
}

export function componentRegistry(): ComponentRegistry
export function componentType(key: string): RegistryComponent | null
