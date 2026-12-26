export const CLIP_TO_CITY_QUERY = `
  SELECT
    clipped.position::int AS position,
    ST_AsGeoJSON(clipped.boundary)::json AS boundary
  FROM (
    SELECT
      item.position,
      ST_Multi(ST_CollectionExtract(
        ST_Intersection(
          ST_MakeValid(ST_SetSRID(ST_GeomFromGeoJSON(item.geometry::text), 4326)),
          city.area_boundary
        ),
        3
      )) AS boundary
    FROM jsonb_array_elements($1::jsonb) WITH ORDINALITY AS item(geometry, position)
    CROSS JOIN city
    WHERE city.id = $2
  ) AS clipped
  WHERE NOT ST_IsEmpty(clipped.boundary)
  ORDER BY clipped.position
`
