export const SELECT_ALL_CONTEXT_OBJECTS_QUERY = `
  SELECT json_build_object(
    'data', json_build_object(
      'type', 'FeatureCollection',
      'features', COALESCE(
        json_agg(
          json_build_object(
            'type', 'Feature',
            'geometry', ST_AsGeoJSON(context_object.area_boundary)::json,
            'properties', json_build_object(
              'id', context_object.id,
              'category', context_object.category,
              'kind', context_object.kind,
              'osm_type', context_object.osm_type,
              'osm_id', context_object.osm_id,
              'area_square_meters', ROUND(ST_Area(context_object.area_boundary_m))
            )
          )
          ORDER BY context_object.id
        ),
        '[]'::json
      )
    ),
    'pagination', NULL
  )::text AS body
  FROM context_object
  WHERE ($1::integer IS NULL OR context_object.city_id = $1)
    AND ($2::text IS NULL OR context_object.category = $2)
`
