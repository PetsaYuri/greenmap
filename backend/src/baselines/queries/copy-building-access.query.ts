export const COPY_BUILDING_ACCESS_QUERY = `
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
      building_id,
      cell_id,
      distance_meters,
      has_access
    FROM building_access
    WHERE baseline_version_id = $2
      AND cell_id <> ALL($3::int[])
    RETURNING 1
  )
  SELECT count(*)::int AS count FROM inserted
`
