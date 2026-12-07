CREATE TABLE cell (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  city_id integer NOT NULL REFERENCES city (id),
  inspire_code text NOT NULL,
  cell_boundary geometry(Polygon, 3035) NOT NULL,
  area_boundary geometry(MultiPolygon, 4326) NOT NULL,
  area_boundary_m geometry(MultiPolygon, 32634)
    GENERATED ALWAYS AS (ST_Transform(area_boundary, 32634)) STORED,
  area_square_meters double precision
    GENERATED ALWAYS AS (ST_Area(ST_Transform(area_boundary, 32634))) STORED,
  CONSTRAINT cell_city_inspire_code_unique UNIQUE (city_id, inspire_code)
);

CREATE INDEX cell_area_boundary_idx
  ON cell USING gist (area_boundary);

CREATE INDEX cell_area_boundary_m_idx
  ON cell USING gist (area_boundary_m);
