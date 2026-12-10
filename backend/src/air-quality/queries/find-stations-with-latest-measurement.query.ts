export const FIND_STATIONS_WITH_LATEST_MEASUREMENT_QUERY = `
  SELECT
    air_stations.id,
    air_stations.name,
    ST_X(air_stations.location) AS longitude,
    ST_Y(air_stations.location) AS latitude,
    latest.measured_at AS "measuredAt",
    latest.pm1,
    latest.pm25,
    latest.pm10
  FROM air_stations
  LEFT JOIN LATERAL (
    SELECT measured_at, pm1, pm25, pm10
    FROM air_measurements
    WHERE air_measurements.station_id = air_stations.id
    ORDER BY measured_at DESC
    LIMIT 1
  ) AS latest ON true
  WHERE air_stations.city_id = $1
  ORDER BY air_stations.id
`
