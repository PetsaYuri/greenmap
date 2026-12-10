export const INSERT_GREEN_FLAT_QUERY = `
  WITH ranked AS (
    SELECT
      green_area.id,
      COALESCE(
        ST_CollectionExtract(
          ST_Difference(green_area.area_boundary_m, unplantable.geometry),
          3
        ),
        green_area.area_boundary_m
      ) AS geometry,
      COALESCE(
        green_area.crown_share::double precision,
        ($3::jsonb ->> green_area.type)::double precision
      ) * CASE WHEN green_area.age = 'young' THEN $4::double precision ELSE 1 END
        AS effective_crown_share
    FROM green_area
    CROSS JOIN LATERAL (
      SELECT ST_Union(covering.geometry) AS geometry
      FROM (
        SELECT building.area_boundary_m AS geometry
        FROM building
        WHERE building.city_id = $2
          AND ST_Intersects(building.area_boundary_m, green_area.area_boundary_m)
        UNION ALL
        SELECT context_object.area_boundary_m
        FROM context_object
        WHERE context_object.city_id = $2
          AND ST_Intersects(context_object.area_boundary_m, green_area.area_boundary_m)
          AND (
            context_object.category = ANY($5::text[])
            OR (
              context_object.category = $6
              AND context_object.kind <> ALL($7::text[])
            )
          )
      ) AS covering
    ) AS unplantable
    WHERE green_area.city_id = $2
      AND green_area.valid_to IS NULL
      AND (
        $8::int[] IS NULL
        OR EXISTS (
          SELECT 1
          FROM green_area AS neighbour
          JOIN cell
            ON cell.id = ANY($8::int[])
            AND ST_Intersects(cell.area_boundary_m, neighbour.area_boundary_m)
          WHERE neighbour.city_id = $2
            AND neighbour.valid_to IS NULL
            AND ST_Intersects(neighbour.area_boundary_m, green_area.area_boundary_m)
        )
      )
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
      AND ($8::int[] IS NULL OR cell.id = ANY($8::int[]))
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
