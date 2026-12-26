import type { OrganismGroup } from '../enums/organism-group.js'
import type { TreeSpecies } from './tree-species.interface.js'

export interface ReviewObservation {
  id: number
  longitude: number
  latitude: number
  accuracy_meters: number
  observed_on: string
  tree_species: TreeSpecies
  trunk_girth_cm: number
  organism_group: OrganismGroup
  lichen_species: { name: string; squares: number }[]
  moss_squares: number | null
  is_near_border: boolean
  is_possible_duplicate: boolean
  photos: string[]
}
