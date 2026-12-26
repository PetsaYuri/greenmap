export const CALCULATE_SCENARIO_QUERY = `
  WITH drawn AS (
    SELECT
      (item.value ->> 'effective_crown_share')::double precision
        AS effective_crown_share,
      ST_Multi(
        ST_CollectionExtract(
          ST_Intersection(
            ST_Transform(
              ST_SetSRID(ST_GeomFromGeoJSON((item.value -> 'geometry')::text), 4326),
              32634
            ),
            city.area_boundary_m
          ),
          3
        )
      ) AS geometry
    FROM jsonb_array_elements($1::jsonb) AS item(value)
    CROSS JOIN city
    WHERE city.id = $2
  ),
  planting AS (
    SELECT
      drawn.effective_crown_share,
      COALESCE(
        ST_Multi(
          ST_CollectionExtract(
            ST_Difference(drawn.geometry, unplantable.geometry),
            3
          )
        ),
        drawn.geometry
      ) AS geometry
    FROM drawn
    CROSS JOIN LATERAL (
      SELECT ST_Union(covering.geometry) AS geometry
      FROM (
        SELECT building.area_boundary_m AS geometry
        FROM building
        WHERE building.city_id = $2
          AND ST_Intersects(building.area_boundary_m, drawn.geometry)
        UNION ALL
        SELECT context_object.area_boundary_m
        FROM context_object
        WHERE context_object.city_id = $2
          AND ST_Intersects(context_object.area_boundary_m, drawn.geometry)
          AND (
            context_object.category = ANY($9::text[])
            OR (
              context_object.category = $10
              AND context_object.kind <> ALL($11::text[])
            )
          )
      ) AS covering
    ) AS unplantable
  ),
  planting_union AS (
    SELECT ST_Union(planting.geometry) AS geometry FROM planting
  ),
  access_planting AS (
    SELECT ST_Union(planting.geometry) AS geometry
    FROM planting
    WHERE ST_Area(planting.geometry) >= $5
  ),
  affected AS (
    SELECT cell.id, cell.inspire_code, cell.area_boundary_m, cell.area_square_meters
    FROM cell
    CROSS JOIN planting_union
    WHERE cell.city_id = $2
      AND ST_DWithin(cell.area_boundary_m, planting_union.geometry, $4)
  ),
  cell_green AS (
    SELECT green_flat.cell_id, ST_Union(green_flat.area_boundary_m) AS geometry
    FROM green_flat
    JOIN affected ON affected.id = green_flat.cell_id
    WHERE green_flat.baseline_version_id = $3
    GROUP BY green_flat.cell_id
  ),
  planting_part AS (
    SELECT
      affected.id AS cell_id,
      planting.effective_crown_share,
      part.geometry,
      ST_Area(
        COALESCE(ST_Difference(part.geometry, cell_green.geometry), part.geometry)
      ) AS free_area
    FROM affected
    JOIN planting ON ST_Intersects(planting.geometry, affected.area_boundary_m)
    CROSS JOIN LATERAL (
      SELECT ST_Intersection(planting.geometry, affected.area_boundary_m) AS geometry
    ) AS part
    LEFT JOIN cell_green ON cell_green.cell_id = affected.id
  ),
  free_part AS (
    SELECT
      planting_part.cell_id,
      sum(planting_part.free_area) AS area,
      sum(planting_part.free_area * planting_part.effective_crown_share)
        AS crown_area
    FROM planting_part
    GROUP BY planting_part.cell_id
  ),
  replaced_part AS (
    SELECT
      planting_part.cell_id,
      sum(
        ST_Area(ST_Intersection(planting_part.geometry, green_flat.area_boundary_m))
      ) AS area,
      sum(
        ST_Area(ST_Intersection(planting_part.geometry, green_flat.area_boundary_m))
          * GREATEST(
            0,
            planting_part.effective_crown_share - green_flat.effective_crown_share
          )
      ) AS crown_area
    FROM planting_part
    JOIN green_flat
      ON green_flat.baseline_version_id = $3
      AND green_flat.cell_id = planting_part.cell_id
      AND ST_Intersects(planting_part.geometry, green_flat.area_boundary_m)
    GROUP BY planting_part.cell_id
  ),
  new_access AS (
    SELECT building_access.cell_id, count(*)::int AS buildings
    FROM building_access
    JOIN building ON building.id = building_access.building_id
    CROSS JOIN access_planting
    WHERE building_access.baseline_version_id = $3
      AND NOT building_access.has_access
      AND ST_DWithin(building.area_boundary_m, access_planting.geometry, $4)
    GROUP BY building_access.cell_id
  ),
  cell_change AS (
    SELECT
      affected.id,
      affected.inspire_code,
      affected.area_square_meters,
      COALESCE(free_part.area, 0) AS green_area_delta,
      COALESCE(replaced_part.area, 0) AS replaced_area,
      COALESCE(free_part.crown_area, 0) AS crown_on_free_land,
      COALESCE(replaced_part.crown_area, 0) AS crown_on_replaced_land,
      COALESCE(free_part.crown_area, 0) + COALESCE(replaced_part.crown_area, 0)
        AS crown_area_delta,
      COALESCE(new_access.buildings, 0) AS buildings_gaining_access
    FROM affected
    LEFT JOIN free_part ON free_part.cell_id = affected.id
    LEFT JOIN replaced_part ON replaced_part.cell_id = affected.id
    LEFT JOIN new_access ON new_access.cell_id = affected.id
  )
  SELECT
    cell_change.id AS "cellId",
    cell_change.inspire_code AS "inspireCode",
    cell_change.area_square_meters AS "areaSquareMeters",
    cell_change.green_area_delta AS "greenAreaDelta",
    cell_change.replaced_area AS "replacedArea",
    cell_change.crown_on_free_land AS "crownOnFreeLand",
    cell_change.crown_on_replaced_land AS "crownOnReplacedLand",
    cell_change.crown_area_delta AS "crownAreaDelta",
    cell_change.buildings_gaining_access AS "buildingsGainingAccess",
    cell_indicator.greening_share AS "greeningShare",
    cell_indicator.crown_cover AS "crownCover",
    cell_indicator.access_share AS "accessShare",
    cell_indicator.cooling,
    cell_indicator.co2_absorption AS "co2Absorption",
    cell_indicator.pollutant_removal AS "pollutantRemoval",
    cell_change.green_area_delta / cell_change.area_square_meters * 100
      AS "greeningShareDelta",
    crown_cover_change.value AS "crownCoverDelta",
    CASE
      WHEN cell_indicator.buildings_total > 0
        THEN cell_change.buildings_gaining_access::double precision
          / cell_indicator.buildings_total * 100
    END AS "accessShareDelta",
    $6 * crown_cover_change.value AS "coolingDelta",
    $7 * cell_change.crown_area_delta * 1e-3 AS "co2AbsorptionDelta",
    $8 * cell_change.crown_area_delta * 1e-6 AS "pollutantRemovalDelta"
  FROM cell_change
  JOIN cell_indicator
    ON cell_indicator.cell_id = cell_change.id
    AND cell_indicator.baseline_version_id = $3
  CROSS JOIN LATERAL (
    SELECT LEAST(
      100 - cell_indicator.crown_cover,
      cell_change.crown_area_delta / cell_change.area_square_meters * 100
    ) AS value
  ) AS crown_cover_change
  WHERE cell_change.green_area_delta > 0
    OR cell_change.crown_area_delta > 0
    OR cell_change.buildings_gaining_access > 0
  ORDER BY cell_change.id
`
