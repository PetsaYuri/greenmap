import type { TreeSpecies } from '@/shared/interfaces/tree-species.interface'

export function toTreeSpeciesLabel(
  { name_uk, name_latin }: TreeSpecies,
  locale: string,
): string {
  return locale === 'uk' ? `${name_uk} (${name_latin})` : name_latin
}
