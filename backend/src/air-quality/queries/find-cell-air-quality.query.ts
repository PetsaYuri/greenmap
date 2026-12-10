export const FIND_CELL_AIR_QUALITY_QUERY = `
  WITH station_average AS (
    SELECT
      air_stations.id,
      air_stations.location_m,
      avg(air_measurements.pm25) AS pm25,
      avg(air_measurements.pm10) AS pm10
    FROM air_stations
    JOIN air_measurements ON air_measurements.station_id = air_stations.id
    WHERE air_stations.city_id = $1
      AND air_measurements.measured_at >= now() - make_interval(days => $2)
    GROUP BY air_stations.id
  ),
  weighted AS (
    SELECT
      cell.id AS cell_id,
      station_average.pm25,
      station_average.pm10,
      1 / power(
        GREATEST(
          ST_Distance(ST_Centroid(cell.area_boundary_m), station_average.location_m),
          $4::double precision
        ),
        $5::double precision
      ) AS weight
    FROM cell
    JOIN station_average
      ON ST_DWithin(
        ST_Centroid(cell.area_boundary_m),
        station_average.location_m,
        $3
      )
    WHERE cell.city_id = $1
  )
  SELECT
    cell.id,
    count(weighted.cell_id)::int AS "stationsCount",
    sum(weighted.pm25 * weighted.weight)
      / sum(weighted.weight) FILTER (WHERE weighted.pm25 IS NOT NULL) AS pm25,
    sum(weighted.pm10 * weighted.weight)
      / sum(weighted.weight) FILTER (WHERE weighted.pm10 IS NOT NULL) AS pm10
  FROM cell
  LEFT JOIN weighted ON weighted.cell_id = cell.id
  WHERE cell.city_id = $1
  GROUP BY cell.id
  ORDER BY cell.id
`
