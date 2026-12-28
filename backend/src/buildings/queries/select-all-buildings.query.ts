export const SELECT_ALL_BUILDINGS_QUERY = `
  SELECT json_build_object(
    'data', json_build_object(
      'type', 'FeatureCollection',
      'features', COALESCE(
        json_agg(
          json_build_object(
            'type', 'Feature',
            'geometry', ST_AsGeoJSON(building.area_boundary)::json,
            'properties', json_build_object(
              'id', building.id,
              'osm_type', building.osm_type,
              'osm_id', building.osm_id,
              'area_square_meters', ROUND(ST_Area(building.area_boundary_m))
            )
          )
          ORDER BY building.id
        ),
        '[]'::json
      )
    ),
    'pagination', NULL
  )::text AS body
  FROM building
  WHERE ($1::integer IS NULL OR building.city_id = $1)
    AND (
      $2::double precision[] IS NULL
      OR ST_Intersects(
        building.area_boundary,
        ST_MakeEnvelope(
          ($2::double precision[])[1],
          ($2::double precision[])[2],
          ($2::double precision[])[3],
          ($2::double precision[])[4],
          4326
        )
      )
    )
`
