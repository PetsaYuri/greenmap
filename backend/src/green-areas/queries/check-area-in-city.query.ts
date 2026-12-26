export const CHECK_AREA_IN_CITY_QUERY = `
  SELECT
    CASE
      WHEN ST_IsValid(area.geometry)
        THEN ST_CoveredBy(area.geometry, city.area_boundary)
      ELSE false
    END AS "isAccepted"
  FROM city
  CROSS JOIN (
    SELECT ST_SetSRID(ST_GeomFromGeoJSON($1), 4326) AS geometry
  ) AS area
  WHERE city.id = $2
`
