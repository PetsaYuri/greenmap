export const INSERT_GREEN_FLAT_QUERY = `
  WITH ranked AS (
    SELECT
      green_area.id,
      green_area.area_boundary_m AS geometry,
      COALESCE(
        green_area.crown_share::double precision,
        ($3::jsonb ->> green_area.type)::double precision
      ) * CASE WHEN green_area.age = 'young' THEN $4::double precision ELSE 1 END
        AS effective_crown_share
    FROM green_area
    WHERE green_area.city_id = $2
  ),
  flat AS (
    SELECT
      ranked.id,
      ranked.effective_crown_share,
      COALESCE(
        ST_Difference(ranked.geometry, higher.geometry),
        ranked.geometry
      ) AS geometry
    FROM ranked
    CROSS JOIN LATERAL (
      SELECT ST_Union(other.geometry) AS geometry
      FROM ranked AS other
      WHERE ST_Intersects(other.geometry, ranked.geometry)
        AND (
          other.effective_crown_share > ranked.effective_crown_share
          OR (
            other.effective_crown_share = ranked.effective_crown_share
            AND other.id < ranked.id
          )
        )
    ) AS higher
  ),
  inserted AS (
    INSERT INTO green_flat (
      baseline_version_id,
      cell_id,
      green_area_id,
      effective_crown_share,
      area_boundary_m
    )
    SELECT $1, cell.id, flat.id, flat.effective_crown_share, piece.geometry
    FROM flat
    JOIN cell
      ON cell.city_id = $2
      AND ST_Intersects(flat.geometry, cell.area_boundary_m)
    CROSS JOIN LATERAL (
      SELECT ST_Multi(
        ST_CollectionExtract(ST_Intersection(flat.geometry, cell.area_boundary_m), 3)
      ) AS geometry
    ) AS piece
    WHERE NOT ST_IsEmpty(piece.geometry)
    RETURNING 1
  )
  SELECT count(*)::int AS count FROM inserted
`
