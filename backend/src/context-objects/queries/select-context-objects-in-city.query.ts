export const SELECT_CONTEXT_OBJECTS_IN_CITY_QUERY = `
  SELECT
    candidate.position::int AS position,
    ST_AsGeoJSON(ST_Transform(clipped.geometry_m, 4326))::jsonb AS "areaBoundary"
  FROM (
    SELECT
      item.position,
      CASE
        WHEN (item.value ->> 'buffer_meters')::double precision > 0
          THEN ST_Buffer(
            source.geometry_m,
            (item.value ->> 'buffer_meters')::double precision / 2
          )
        ELSE ST_MakeValid(source.geometry_m)
      END AS geometry_m
    FROM jsonb_array_elements($1::jsonb) WITH ORDINALITY AS item(value, position)
    CROSS JOIN LATERAL (
      SELECT ST_Transform(
        ST_SetSRID(ST_GeomFromGeoJSON((item.value -> 'geometry')::text), 4326),
        32634
      ) AS geometry_m
    ) AS source
  ) AS candidate
  CROSS JOIN city
  CROSS JOIN LATERAL (
    SELECT ST_Multi(
      ST_CollectionExtract(
        ST_Intersection(candidate.geometry_m, city.area_boundary_m),
        3
      )
    ) AS geometry_m
  ) AS clipped
  WHERE city.id = $2
    AND NOT ST_IsEmpty(clipped.geometry_m)
  ORDER BY candidate.position
`
