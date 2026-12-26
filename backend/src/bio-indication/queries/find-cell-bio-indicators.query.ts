import { PLACED_TREES_QUERY } from './placed-trees.query.js'

export const FIND_CELL_BIO_INDICATORS_QUERY = `
  ${PLACED_TREES_QUERY}
  SELECT
    cell_id AS "cellId",
    organism_group AS "organismGroup",
    COUNT(*)::integer AS "treeCount",
    percentile_cont(0.5) WITHIN GROUP (ORDER BY tree_value) AS median
  FROM placed
  GROUP BY cell_id, organism_group
  ORDER BY cell_id
`
