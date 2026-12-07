export const VALIDATE_PLANTINGS_QUERY = `
  WITH planting AS (
    SELECT
      item.position::int AS position,
      ST_SetSRID(ST_GeomFromGeoJSON(item.value::text), 4326) AS geometry
    FROM jsonb_array_elements($1::jsonb) WITH ORDINALITY AS item(value, position)
  ),
  checked AS (
    SELECT
      planting.position,
      ST_IsValid(planting.geometry) AS is_valid,
      ST_IsValidReason(planting.geometry) AS invalid_reason,
      CASE
        WHEN ST_IsValid(planting.geometry)
          THEN ST_Transform(planting.geometry, 32634)
      END AS geometry_m
    FROM planting
  )
  SELECT
    checked.position,
    checked.is_valid AS "isValid",
    checked.invalid_reason AS "invalidReason",
    COALESCE(
      ST_Area(ST_Intersection(checked.geometry_m, city.area_boundary_m)),
      0
    ) AS "areaInCity",
    (
      SELECT array_agg(other.position ORDER BY other.position)
      FROM checked AS other
      WHERE other.position > checked.position
        AND ST_Relate(other.geometry_m, checked.geometry_m, '2********')
    ) AS "overlappingPositions"
  FROM checked
  CROSS JOIN city
  WHERE city.id = $2
  ORDER BY checked.position
`
