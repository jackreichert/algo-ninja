export const publicAssets = ['art/torii.svg', 'art/mountains.svg'] as const

export function publicAsset(file: (typeof publicAssets)[number]) {
  const base = import.meta.env.BASE_URL
  return `${base.endsWith('/') ? base : `${base}/`}${file}`
}
