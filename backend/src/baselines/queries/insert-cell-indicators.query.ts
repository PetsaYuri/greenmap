export const INSERT_CELL_INDICATORS_QUERY = `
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
      cell.id,
      green.area / cell.area_square_meters * 100,
      cover.value,
      CASE
        WHEN access.total > 0
          THEN access.with_access::double precision / access.total * 100
      END,
      $3 * cover.value,
      $4 * green.crown_area * 1e-3,
      $5 * green.crown_area * 1e-6,
      green.crown_area,
      green.area,
      access.total,
      access.with_access
    FROM cell
    CROSS JOIN LATERAL (
      SELECT
        COALESCE(sum(ST_Area(green_flat.area_boundary_m)), 0) AS area,
        COALESCE(
          sum(ST_Area(green_flat.area_boundary_m) * green_flat.effective_crown_share),
          0
        ) AS crown_area
      FROM green_flat
      WHERE green_flat.baseline_version_id = $1
        AND green_flat.cell_id = cell.id
    ) AS green
    CROSS JOIN LATERAL (
      SELECT LEAST(100, green.crown_area / cell.area_square_meters * 100) AS value
    ) AS cover
    CROSS JOIN LATERAL (
      SELECT
        count(*)::int AS total,
        (count(*) FILTER (WHERE building_access.has_access))::int AS with_access
      FROM building_access
      WHERE building_access.baseline_version_id = $1
        AND building_access.cell_id = cell.id
    ) AS access
    WHERE cell.city_id = $2
      AND ($6::int[] IS NULL OR cell.id = ANY($6::int[]))
    RETURNING 1
  )
  SELECT count(*)::int AS count FROM inserted
`
