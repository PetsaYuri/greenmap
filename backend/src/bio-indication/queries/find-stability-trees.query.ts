import { PLACED_TREES_QUERY } from './placed-trees.query.js'

export const FIND_STABILITY_TREES_QUERY = `
  ${PLACED_TREES_QUERY}
  SELECT
    placed.inspire_code AS "cellCode",
    placed.organism_group AS "organismGroup",
    tree_species.name_uk AS species,
    placed.tree_value AS value,
    placed.is_north AS "isNorth",
    placed.is_east AS "isEast"
  FROM placed
  JOIN tree_species ON tree_species.id = placed.tree_species_id
  ORDER BY placed.inspire_code, placed.id
`
