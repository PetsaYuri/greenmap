'use client'

import 'leaflet/dist/leaflet.css'
import type { Feature, MultiPolygon } from 'geojson'
import { geoJSON } from 'leaflet'
import { useTranslations } from 'next-intl'
import { useEffect, useMemo, useState } from 'react'
import { GeoJSON, MapContainer, Pane } from 'react-leaflet'
import { getBuildings } from '@/features/building/api/get-buildings'
import { BuildingLayer } from '@/features/building/components/building-layer'
import { getCities } from '@/features/city/api/get-cities'
import { getGreenAreas } from '@/features/green-area/api/get-green-areas'
import { GreenAreaLayer } from '@/features/green-area/components/green-area-layer'
import { MAP_ATTRIBUTION } from '@/features/map/config/map.config'
import type { GreenAreaProperties } from '@/shared/interfaces/green-area-properties.interface'
import { ScenarioMessageKey } from '@/utils/i18n/enums/scenario-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import '../styles/comparison.css'
import { findSharedAreas } from '../utils/find-shared-areas'
import type { ComparisonMapProps } from './interfaces/comparison-map-props.interface'

const PLANTING_PANE_Z_INDEX = Number(
  process.env.NEXT_PUBLIC_MAP_PLANTINGS_PANE_Z_INDEX,
)

export function ComparisonMap({ first, second }: ComparisonMapProps) {
  const translate = useTranslations(TranslationNamespace.SCENARIO)
  const [greenAreas, setGreenAreas] = useState<
    Feature<MultiPolygon, GreenAreaProperties>[]
  >([])
  const [buildings, setBuildings] = useState<Feature<MultiPolygon>[]>([])
  const bounds = useMemo(
    () =>
      geoJSON({
        type: 'GeometryCollection',
        geometries: [...first.plantings, ...second.plantings].map(
          ({ geometry }) => geometry,
        ),
      } as GeoJSON.GeometryCollection).getBounds(),
    [first, second],
  )
  const sharedAreas = useMemo(
    () => findSharedAreas(first.plantings, second.plantings),
    [first, second],
  )

  useEffect(() => {
    let isCancelled = false

    getCities()
      .then(([city]) =>
        Promise.all([
          getGreenAreas(city.id).then((loadedGreenAreas) => {
            if (!isCancelled) {
              setGreenAreas(loadedGreenAreas)
            }
          }),
          getBuildings(city.id).then((loadedBuildings) => {
            if (!isCancelled) {
              setBuildings(loadedBuildings)
            }
          }),
        ]),
      )
      .catch(() => {})

    return () => {
      isCancelled = true
    }
  }, [])

  return (
    <div className="flex flex-col gap-2 rounded bg-white p-3 text-sm shadow">
      <ul className="flex flex-wrap gap-4">
        {[
          { scenario: first, swatch: 'compared-swatch-first' },
          { scenario: second, swatch: 'compared-swatch-second' },
        ].map(({ scenario, swatch }) => (
          <li key={scenario.id} className="flex items-center gap-2">
            <span className={`h-4 w-4 shrink-0 ${swatch}`} />
            <span className="break-words">{scenario.name}</span>
          </li>
        ))}
        {sharedAreas.length > 0 && (
          <li className="flex items-center gap-2 font-medium">
            <span className="compared-swatch-shared h-4 w-4 shrink-0" />
            {translate(ScenarioMessageKey.IN_BOTH_SCENARIOS)}
          </li>
        )}
      </ul>
      <MapContainer
        bounds={bounds}
        boundsOptions={{ padding: [40, 40] }}
        className="isolate h-96 w-full bg-zinc-100"
      >
        <GreenAreaLayer greenAreas={greenAreas} />
        <BuildingLayer buildings={buildings} />
        <Pane
          name="compared-plantings"
          style={{ zIndex: PLANTING_PANE_Z_INDEX }}
        >
          {first.plantings.map(({ geometry }, index) => (
            <GeoJSON
              key={index}
              data={geometry}
              style={{ className: 'compared-planting-first' }}
              attribution={MAP_ATTRIBUTION}
              interactive={false}
            />
          ))}
          {second.plantings.map(({ geometry }, index) => (
            <GeoJSON
              key={index}
              data={geometry}
              style={{ className: 'compared-planting-second' }}
              interactive={false}
            />
          ))}
          {sharedAreas.map((sharedArea, index) => (
            <GeoJSON
              key={index}
              data={sharedArea}
              style={{ className: 'compared-shared-area' }}
              interactive={false}
            />
          ))}
        </Pane>
      </MapContainer>
    </div>
  )
}
