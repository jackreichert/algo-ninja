// A course folder opts in by shipping an exercise and a rubric. The editor does not list slugs.
const exerciseFiles = import.meta.glob('../../../system-designs/*/exercise.json')
const rubricFiles = import.meta.glob('../../../system-designs/*/rubric.json')

function hasFile(files: Record<string, unknown>, slug: string, name: string): boolean {
  const suffix = `/${slug}/${name}`
  return Object.keys(files).some(path => path.endsWith(suffix))
}

export function offersDesign(slug: string): boolean {
  return hasFile(exerciseFiles, slug, 'exercise.json') && hasFile(rubricFiles, slug, 'rubric.json')
}
