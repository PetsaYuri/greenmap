export const INSERT_BUILDING_ACCESS_QUERY = `
  WITH eligible_green_area AS (
    SELECT green_area.id
    FROM green_area
    CROSS JOIN LATERAL (
      SELECT ST_Union(covering.geometry) AS geometry
      FROM (
        SELECT building.area_boundary_m AS geometry
        FROM building
        WHERE building.city_id = $2
          AND ST_Intersects(building.area_boundary_m, green_area.area_boundary_m)
        UNION ALL
        SELECT context_object.area_boundary_m
        FROM context_object
        WHERE context_object.city_id = $2
          AND ST_Intersects(context_object.area_boundary_m, green_area.area_boundary_m)
          AND (
            context_object.category = ANY($5::text[])
            OR (
              context_object.category = $6
              AND context_object.kind <> ALL($7::text[])
            )
          )
      ) AS covering
    ) AS unplantable
    CROSS JOIN LATERAL (
      SELECT COALESCE(
        ST_Area(ST_Difference(green_area.area_boundary_m, unplantable.geometry)),
        ST_Area(green_area.area_boundary_m)
      ) AS value
    ) AS plantable_area
    WHERE green_area.city_id = $2
      AND green_area.valid_to IS NULL
      AND plantable_area.value > 0
      AND plantable_area.value >= $3
  ),
  inserted AS (
    INSERT INTO building_access (
      baseline_version_id,
      building_id,
      cell_id,
      distance_meters,
      has_access
    )
    SELECT
      $1,
      building.id,
      building_cell.id,
      nearest.distance,
      COALESCE(nearest.distance <= $4, false)
    FROM building
    CROSS JOIN LATERAL (
      SELECT cell.id
      FROM cell
      WHERE cell.city_id = $2
        AND ST_Intersects(cell.area_boundary_m, building.centroid_m)
      ORDER BY cell.id
      LIMIT 1
    ) AS building_cell
    LEFT JOIN LATERAL (
      SELECT ST_Distance(building.area_boundary_m, green_area.area_boundary_m)
        AS distance
      FROM green_area
      WHERE green_area.city_id = $2
        AND green_area.id IN (SELECT eligible_green_area.id FROM eligible_green_area)
      ORDER BY green_area.area_boundary_m <-> building.area_boundary_m
      LIMIT 1
    ) AS nearest ON true
    WHERE building.city_id = $2
      AND ($8::int[] IS NULL OR building_cell.id = ANY($8::int[]))
    RETURNING 1
  )
  SELECT count(*)::int AS count FROM inserted
`
