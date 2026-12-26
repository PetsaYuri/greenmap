CREATE TABLE city (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL UNIQUE,
  area_boundary geometry(MultiPolygon, 4326) NOT NULL,
  area_boundary_m geometry(MultiPolygon, 32634)
    GENERATED ALWAYS AS (ST_Transform(area_boundary, 32634)) STORED
);
