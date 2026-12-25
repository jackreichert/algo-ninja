// One section still needs a menu when Browse or the language switch leaves the header.
export function showHeaderMenu(sectionCount: number, fold: boolean): boolean {
  return sectionCount > 1 || fold
}
