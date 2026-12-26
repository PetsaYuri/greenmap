export const COPY_CELL_INDICATORS_QUERY = `
  WITH inserted AS (
    INSERT INTO cell_indicator (
      baseline_version_id,
      cell_id,
      greening_share,
      crown_cover,
      access_share,
      cooling,
      co2_absorption,
      pollutant_removal,
      crown_area_square_meters,
      green_area_square_meters,
      buildings_total,
      buildings_with_access
    )
    SELECT
      $1,
      cell_id,
      greening_share,
      crown_cover,
      access_share,
      cooling,
      co2_absorption,
      pollutant_removal,
      crown_area_square_meters,
      green_area_square_meters,
      buildings_total,
      buildings_with_access
    FROM cell_indicator
    WHERE baseline_version_id = $2
      AND cell_id <> ALL($3::int[])
    RETURNING 1
  )
  SELECT count(*)::int AS count FROM inserted
`
