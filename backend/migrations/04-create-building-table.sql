CREATE TABLE building (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  city_id integer NOT NULL REFERENCES city (id),
  osm_id bigint,
  area_boundary geometry(MultiPolygon, 4326) NOT NULL,
  area_boundary_m geometry(MultiPolygon, 32634)
    GENERATED ALWAYS AS (ST_Transform(area_boundary, 32634)) STORED,
  centroid_m geometry(Point, 32634)
    GENERATED ALWAYS AS (ST_Centroid(ST_Transform(area_boundary, 32634))) STORED
);
