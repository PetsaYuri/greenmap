export const SELECT_BUILDINGS_IN_CITY_QUERY = `
  SELECT item.position::int AS position
  FROM jsonb_array_elements($1::jsonb) WITH ORDINALITY AS item(geometry, position)
  CROSS JOIN city
  WHERE city.id = $2
    AND ST_Within(
      ST_Centroid(
        ST_Transform(
          ST_SetSRID(ST_GeomFromGeoJSON(item.geometry::text), 4326),
          32634
        )
      ),
      city.area_boundary_m
    )
  ORDER BY item.position
`
