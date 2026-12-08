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
  ),
  clipped AS (
    SELECT
      checked.position,
      ST_Intersection(checked.geometry_m, city.area_boundary_m) AS geometry
    FROM checked
    CROSS JOIN city
    WHERE city.id = $2
  )
  SELECT
    checked.position,
    checked.is_valid AS "isValid",
    checked.invalid_reason AS "invalidReason",
    COALESCE(ST_Area(clipped.geometry), 0) AS "areaInCity",
    COALESCE(
      ST_Area(ST_Difference(clipped.geometry, unplantable.geometry)),
      ST_Area(clipped.geometry),
      0
    ) AS "plantableArea",
    (
      SELECT array_agg(other.position ORDER BY other.position)
      FROM checked AS other
      WHERE other.position > checked.position
        AND ST_Relate(other.geometry_m, checked.geometry_m, '2********')
    ) AS "overlappingPositions"
  FROM checked
  JOIN clipped ON clipped.position = checked.position
  CROSS JOIN LATERAL (
    SELECT ST_Union(covering.geometry) AS geometry
    FROM (
      SELECT building.area_boundary_m AS geometry
      FROM building
      WHERE building.city_id = $2
        AND ST_Intersects(building.area_boundary_m, clipped.geometry)
      UNION ALL
      SELECT context_object.area_boundary_m
      FROM context_object
      WHERE context_object.city_id = $2
        AND ST_Intersects(context_object.area_boundary_m, clipped.geometry)
        AND (
          context_object.category = ANY($3::text[])
          OR (
            context_object.category = $4
            AND context_object.kind <> ALL($5::text[])
          )
        )
    ) AS covering
  ) AS unplantable
  ORDER BY checked.position
`
