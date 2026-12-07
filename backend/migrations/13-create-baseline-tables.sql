CREATE TABLE baseline_version (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  city_id integer NOT NULL REFERENCES city (id),
  created_at timestamptz NOT NULL DEFAULT now(),
  params_snapshot jsonb NOT NULL,
  is_current boolean NOT NULL DEFAULT false
);

CREATE UNIQUE INDEX baseline_version_current_unique
  ON baseline_version (city_id) WHERE is_current;

CREATE TABLE green_flat (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  baseline_version_id integer NOT NULL
    REFERENCES baseline_version (id) ON DELETE CASCADE,
  cell_id integer NOT NULL REFERENCES cell (id) ON DELETE CASCADE,
  green_area_id integer NOT NULL REFERENCES green_area (id),
  effective_crown_share double precision NOT NULL,
  area_boundary_m geometry(MultiPolygon, 32634) NOT NULL
);

CREATE INDEX green_flat_version_cell_idx
  ON green_flat (baseline_version_id, cell_id);

CREATE INDEX green_flat_area_boundary_m_idx
  ON green_flat USING gist (area_boundary_m);

CREATE TABLE building_access (
  baseline_version_id integer NOT NULL
    REFERENCES baseline_version (id) ON DELETE CASCADE,
  building_id integer NOT NULL REFERENCES building (id),
  cell_id integer NOT NULL REFERENCES cell (id) ON DELETE CASCADE,
  distance_meters double precision,
  has_access boolean NOT NULL,
  PRIMARY KEY (baseline_version_id, building_id)
);

CREATE INDEX building_access_version_cell_idx
  ON building_access (baseline_version_id, cell_id);

CREATE TABLE cell_indicator (
  baseline_version_id integer NOT NULL
    REFERENCES baseline_version (id) ON DELETE CASCADE,
  cell_id integer NOT NULL REFERENCES cell (id) ON DELETE CASCADE,
  greening_share double precision NOT NULL,
  crown_cover double precision NOT NULL,
  access_share double precision,
  cooling double precision NOT NULL,
  co2_absorption double precision NOT NULL,
  pollutant_removal double precision NOT NULL,
  crown_area_square_meters double precision NOT NULL,
  green_area_square_meters double precision NOT NULL,
  buildings_total integer NOT NULL,
  buildings_with_access integer NOT NULL,
  PRIMARY KEY (baseline_version_id, cell_id)
);
