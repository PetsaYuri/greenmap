export const CHECK_OBSERVATION_LOCATION_QUERY = `
  WITH tree AS (
    SELECT ST_Transform(ST_SetSRID(ST_MakePoint($1, $2), 4326), 32634)
      AS location_m
  )
  SELECT
    ST_Distance(ST_Boundary(cell.area_boundary_m), tree.location_m)
      < $3::double precision AS "isNearBorder",
    EXISTS (
      SELECT 1
      FROM bio_observations AS other
      WHERE other.organism_group = $5
        AND other.tree_species_id = $6
        AND other.status <> $7
        AND ST_DWithin(
          other.location_m,
          tree.location_m,
          GREATEST(other.accuracy_meters, $3::double precision)
        )
    ) AS "isPossibleDuplicate"
  FROM tree
  JOIN cell
    ON cell.city_id = $4
    AND ST_Intersects(cell.area_boundary_m, tree.location_m)
  ORDER BY cell.id
  LIMIT 1
`
