export const INSERT_BUILDING_ACCESS_QUERY = `
  WITH inserted AS (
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
        AND ST_Area(green_area.area_boundary_m) >= $3
      ORDER BY green_area.area_boundary_m <-> building.area_boundary_m
      LIMIT 1
    ) AS nearest ON true
    WHERE building.city_id = $2
    RETURNING 1
  )
  SELECT count(*)::int AS count FROM inserted
`
