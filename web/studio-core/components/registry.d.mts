export type ProviderMatch = {
  service: string
  link: string
  caveat: string
  reviewed: string
}

export type ProviderInfo = {
  provider: string
  note: string | null
  caveat: string | null
  reviewed: string | null
  matches: readonly ProviderMatch[]
}

export type LibraryRole = {role: string, summary: string}
export type LibraryRelationship = {name: string, summary: string}

export type LibraryType = {
  key: string
  label: string
  purpose: string
  tradeoffs: readonly string[]
  roles: readonly LibraryRole[]
  relationships: readonly LibraryRelationship[]
  providers: readonly ProviderInfo[]
}

export type LibrarySection = {
  id: string
  label: string
  types: readonly LibraryType[]
}

export function librarySections(): readonly LibrarySection[]
