CREATE TABLE air_stations (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  city_id integer NOT NULL REFERENCES city (id),
  source_id integer NOT NULL UNIQUE,
  name text NOT NULL,
  location geometry(Point, 4326) NOT NULL,
  location_m geometry(Point, 32634)
    GENERATED ALWAYS AS (ST_Transform(location, 32634)) STORED
);

CREATE TABLE air_measurements (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  station_id integer NOT NULL REFERENCES air_stations (id) ON DELETE CASCADE,
  measured_at timestamptz NOT NULL,
  pm1 double precision CHECK (pm1 >= 0),
  pm25 double precision CHECK (pm25 >= 0),
  pm10 double precision CHECK (pm10 >= 0),
  UNIQUE (station_id, measured_at)
);
