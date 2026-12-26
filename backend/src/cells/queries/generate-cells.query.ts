export const GENERATE_CELLS_QUERY = `
  SELECT
    ST_XMin(grid.geom) AS "lowerLeftX",
    ST_YMin(grid.geom) AS "lowerLeftY",
    ST_AsGeoJSON(grid.geom, 9, 0)::jsonb AS "cellBoundary",
    ST_AsGeoJSON(ST_Transform(clipped.geometry, 4326))::jsonb AS "areaBoundary"
  FROM city
  CROSS JOIN LATERAL (
    SELECT ST_Transform(city.area_boundary, 3035) AS geometry
  ) AS city_laea
  CROSS JOIN LATERAL ST_SquareGrid($2, city_laea.geometry) AS grid
  CROSS JOIN LATERAL (
    SELECT ST_Multi(
      ST_CollectionExtract(ST_Intersection(grid.geom, city_laea.geometry), 3)
    ) AS geometry
  ) AS clipped
  WHERE city.id = $1
    AND ST_Intersects(grid.geom, city_laea.geometry)
    AND NOT ST_IsEmpty(clipped.geometry)
  ORDER BY "lowerLeftY", "lowerLeftX"
`
