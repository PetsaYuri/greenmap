import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm'
import type { BarkGroup } from '../shared/enums/bark-group.js'

@Entity({ name: 'tree_species' })
export class TreeSpeciesEntity {
  @PrimaryGeneratedColumn('identity', { generatedIdentity: 'ALWAYS' })
  id: number

  @Column({ name: 'name_uk', type: 'text' })
  nameUk: string

  @Column({ name: 'name_latin', type: 'text' })
  nameLatin: string

  @Column({ name: 'bark_group', type: 'text' })
  barkGroup: BarkGroup
}
