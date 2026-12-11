import type { OrganismGroup } from '../enums/organism-group.js'

export interface CreateObservationRequest {
  longitude: number
  latitude: number
  accuracy_meters: number
  observed_on: string
  tree_species_id: number
  trunk_girth_cm: number
  organism_group: OrganismGroup
  lichen_species?: { name: string; squares: number }[]
  moss_squares?: number
  photos: string[]
}
