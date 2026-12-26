import type { TreeSpecies } from '@/shared/interfaces/tree-species.interface'
import { fetchData } from '@/utils/api/fetch-data'

const TREE_SPECIES_PATH = process.env.NEXT_PUBLIC_API_TREE_SPECIES_PATH!

export async function getTreeSpecies(): Promise<TreeSpecies[]> {
  const { data } = await fetchData<TreeSpecies[]>(TREE_SPECIES_PATH)

  return data
}
