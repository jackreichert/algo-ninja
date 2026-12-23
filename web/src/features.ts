// A local preview copied to a public host must not expose preview features.
const allowed = !__LOCAL_PROFILE__ || typeof location === 'undefined' ||
  ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)

export const systemDesign = __FLAGS__.systemDesign && allowed
export const progress = __FLAGS__.progress && allowed
