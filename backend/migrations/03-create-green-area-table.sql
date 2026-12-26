CREATE TABLE green_area (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  city_id integer NOT NULL REFERENCES city (id),
  osm_id bigint,
  name text NOT NULL,
  type text NOT NULL CHECK (type IN ('park', 'square', 'forest', 'lawn')),
  crown_share numeric(3, 2) CHECK (crown_share BETWEEN 0 AND 1),
  age text NOT NULL DEFAULT 'mature' CHECK (age IN ('young', 'mature')),
  source text NOT NULL CHECK (source IN ('osm', 'manual', 'import')),
  area_boundary geometry(MultiPolygon, 4326) NOT NULL,
  area_boundary_m geometry(MultiPolygon, 32634)
    GENERATED ALWAYS AS (ST_Transform(area_boundary, 32634)) STORED
);
