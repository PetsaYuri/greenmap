ALTER TABLE green_area
  ADD COLUMN osm_type text CHECK (osm_type IN ('way', 'relation')),
  ADD CONSTRAINT green_area_osm_object_unique UNIQUE (osm_type, osm_id),
  ADD CONSTRAINT green_area_osm_object_complete CHECK (
    (osm_type IS NULL AND osm_id IS NULL)
    OR (osm_type IS NOT NULL AND osm_id IS NOT NULL)
  );
