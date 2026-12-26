CREATE TABLE context_object (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  city_id integer NOT NULL REFERENCES city (id),
  category text NOT NULL CHECK (
    category IN ('road', 'railway', 'water', 'parking', 'other')
  ),
  kind text NOT NULL,
  osm_type text NOT NULL CHECK (osm_type IN ('way', 'relation')),
  osm_id bigint NOT NULL,
  area_boundary geometry(MultiPolygon, 4326) NOT NULL,
  area_boundary_m geometry(MultiPolygon, 32634)
    GENERATED ALWAYS AS (ST_Transform(area_boundary, 32634)) STORED,
  CONSTRAINT context_object_osm_object_unique UNIQUE (osm_type, osm_id)
);

CREATE INDEX context_object_area_boundary_idx
  ON context_object USING gist (area_boundary);

CREATE INDEX context_object_area_boundary_m_idx
  ON context_object USING gist (area_boundary_m);
