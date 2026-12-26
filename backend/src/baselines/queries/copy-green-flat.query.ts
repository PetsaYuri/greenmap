export const COPY_GREEN_FLAT_QUERY = `
  WITH inserted AS (
    INSERT INTO green_flat (
      baseline_version_id,
      cell_id,
      green_area_id,
      effective_crown_share,
      area_boundary_m
    )
    SELECT
      $1,
      cell_id,
      green_area_id,
      effective_crown_share,
      area_boundary_m
    FROM green_flat
    WHERE baseline_version_id = $2
      AND cell_id <> ALL($3::int[])
    RETURNING 1
  )
  SELECT count(*)::int AS count FROM inserted
`
