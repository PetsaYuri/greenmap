CREATE INDEX green_area_area_boundary_idx
  ON green_area USING gist (area_boundary);

CREATE INDEX green_area_area_boundary_m_idx
  ON green_area USING gist (area_boundary_m);

CREATE INDEX building_area_boundary_idx
  ON building USING gist (area_boundary);

CREATE INDEX building_area_boundary_m_idx
  ON building USING gist (area_boundary_m);

CREATE INDEX building_centroid_m_idx
  ON building USING gist (centroid_m);

CREATE INDEX city_area_boundary_m_idx
  ON city USING gist (area_boundary_m);
