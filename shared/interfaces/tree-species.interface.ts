import type { BarkGroup } from '../enums/bark-group.js'

export interface TreeSpecies {
  id: number
  name_uk: string
  name_latin: string
  bark_group: BarkGroup
}
