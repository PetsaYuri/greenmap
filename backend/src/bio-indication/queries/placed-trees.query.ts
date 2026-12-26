export const PLACED_TREES_QUERY = `
  WITH counted AS (
    SELECT
      observation.id,
      observation.organism_group,
      observation.tree_species_id,
      observation.observed_on,
      observation.location_m,
      observation.accuracy_meters,
      (
        CASE
          WHEN observation.moss_squares IS NULL THEN (
            SELECT COALESCE(SUM((species ->> 'squares')::integer), 0)
            FROM jsonb_array_elements(observation.lichen_species) AS species
          )
          ELSE observation.moss_squares * 100.0 / $5::integer
        END
      )::double precision AS tree_value
    FROM bio_observations AS observation
    JOIN tree_species ON tree_species.id = observation.tree_species_id
    WHERE observation.city_id = $1
      AND observation.status = $2
      AND tree_species.bark_group = $3
      AND observation.observed_on >=
        (now() AT TIME ZONE $6)::date - make_interval(months => $4::integer)
  ),
  latest AS (
    SELECT *
    FROM counted AS tree
    WHERE NOT EXISTS (
      SELECT 1
      FROM counted AS newer
      WHERE newer.organism_group = tree.organism_group
        AND newer.tree_species_id = tree.tree_species_id
        AND (newer.observed_on, newer.id) > (tree.observed_on, tree.id)
        AND ST_DWithin(
          newer.location_m,
          tree.location_m,
          GREATEST(newer.accuracy_meters, tree.accuracy_meters)
        )
    )
  ),
  placed AS (
    SELECT
      latest.id,
      latest.organism_group,
      latest.tree_species_id,
      latest.tree_value,
      cell.id AS cell_id,
      cell.inspire_code,
      ST_Y(latest.location_m) > ST_Y(ST_Centroid(cell.area_boundary_m))
        AS is_north,
      ST_X(latest.location_m) > ST_X(ST_Centroid(cell.area_boundary_m))
        AS is_east
    FROM latest
    JOIN LATERAL (
      SELECT id, inspire_code, area_boundary_m
      FROM cell
      WHERE cell.city_id = $1
        AND ST_Intersects(cell.area_boundary_m, latest.location_m)
      ORDER BY cell.id
      LIMIT 1
    ) AS cell ON true
  )
`
