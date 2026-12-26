export const FIND_AFFECTED_CELLS_QUERY = `
  WITH changed AS (
    SELECT green_area.area_boundary_m AS geometry
    FROM green_area
    JOIN baseline_version ON baseline_version.id = $1
    WHERE green_area.city_id = $2
      AND green_area.changed_at > baseline_version.created_at
  )
  SELECT cell.id
  FROM cell
  JOIN changed ON ST_DWithin(cell.area_boundary_m, changed.geometry, $3)
  WHERE cell.city_id = $2
  UNION
  SELECT building_access.cell_id
  FROM building_access
  JOIN building ON building.id = building_access.building_id
  JOIN changed ON ST_DWithin(building.area_boundary_m, changed.geometry, $3)
  WHERE building_access.baseline_version_id = $1
`
