'use client'

import 'leaflet/dist/leaflet.css'
import type { Feature, MultiPolygon } from 'geojson'
import { useTranslations } from 'next-intl'
import { useEffect, useMemo, useState } from 'react'
import { MapContainer } from 'react-leaflet'
import { getBuildings } from '@/features/building/api/get-buildings'
import { BuildingLayer } from '@/features/building/components/building-layer'
import { getCells } from '@/features/cell/api/get-cells'
import { CellClickHandler } from '@/features/cell/components/cell-click-handler'
import { CellLayer } from '@/features/cell/components/cell-layer'
import { CellPanel } from '@/features/cell/components/cell-panel'
import { IndicatorLegend } from '@/features/cell/components/indicator-legend'
import { IndicatorSwitcher } from '@/features/cell/components/indicator-switcher'
import { CellIndicator } from '@/features/cell/enums/cell-indicator.enum'
import { getIndicatorMaxValue } from '@/features/cell/utils/get-indicator-max-value'
import { getCities } from '@/features/city/api/get-cities'
import { getCity } from '@/features/city/api/get-city'
import { CityBoundaryLayer } from '@/features/city/components/city-boundary-layer'
import { getContextObjects } from '@/features/context-object/api/get-context-objects'
import { ContextObjectLayer } from '@/features/context-object/components/context-object-layer'
import { getGreenAreas } from '@/features/green-area/api/get-green-areas'
import { GreenAreaLayer } from '@/features/green-area/components/green-area-layer'
import type { CellProperties } from '@/shared/interfaces/cell-properties.interface'
import type { City } from '@/shared/interfaces/city.interface'
import type { ContextObjectProperties } from '@/shared/interfaces/context-object-properties.interface'
import type { GreenAreaProperties } from '@/shared/interfaces/green-area-properties.interface'
import { MapMessageKey } from '@/utils/i18n/enums/map-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import { MAP_CENTER, MAP_ZOOM } from '../config/map.config'

export function MapView() {
  const translate = useTranslations(TranslationNamespace.MAP)
  const [city, setCity] = useState<Feature<MultiPolygon, City> | null>(null)
  const [greenAreas, setGreenAreas] = useState<
    Feature<MultiPolygon, GreenAreaProperties>[]
  >([])
  const [buildings, setBuildings] = useState<Feature<MultiPolygon>[]>([])
  const [contextObjects, setContextObjects] = useState<
    Feature<MultiPolygon, ContextObjectProperties>[]
  >([])
  const [cells, setCells] = useState<Feature<MultiPolygon, CellProperties>[]>(
    [],
  )
  const [indicator, setIndicator] = useState(CellIndicator.GREENING_SHARE)
  const [selectedCellId, setSelectedCellId] = useState<number | null>(null)
  const [isCityMissing, setIsCityMissing] = useState(false)
  const [loadError, setLoadError] = useState<unknown>(null)

  useEffect(() => {
    let isCancelled = false

    async function loadCity() {
      try {
        const [firstCity] = await getCities()

        if (!firstCity) {
          if (!isCancelled) {
            setIsCityMissing(true)
          }

          return
        }

        const loadedCity = await getCity(firstCity.id)

        if (isCancelled) {
          return
        }

        setCity(loadedCity)

        await Promise.all([
          getGreenAreas(firstCity.id).then((loadedGreenAreas) => {
            if (!isCancelled) {
              setGreenAreas(loadedGreenAreas)
            }
          }),
          getBuildings(firstCity.id).then((loadedBuildings) => {
            if (!isCancelled) {
              setBuildings(loadedBuildings)
            }
          }),
          getContextObjects(firstCity.id).then((loadedContextObjects) => {
            if (!isCancelled) {
              setContextObjects(loadedContextObjects)
            }
          }),
          getCells(firstCity.id).then((loadedCells) => {
            if (!isCancelled) {
              setCells(loadedCells)
            }
          }),
        ])
      } catch (error) {
        if (!isCancelled) {
          setLoadError(error)
        }
      }
    }

    void loadCity()

    return () => {
      isCancelled = true
    }
  }, [])

  const indicatorMaxValue = useMemo(
    () => getIndicatorMaxValue(cells, indicator),
    [cells, indicator],
  )

  const selectedCell = useMemo(
    () => cells.find((cell) => cell.properties.id === selectedCellId) ?? null,
    [cells, selectedCellId],
  )

  if (loadError) {
    throw loadError
  }

  return (
    <div className="relative h-full w-full">
      <MapContainer
        center={MAP_CENTER}
        zoom={MAP_ZOOM}
        className="h-full w-full bg-zinc-100"
      >
        {city && <CityBoundaryLayer city={city} />}
        <ContextObjectLayer contextObjects={contextObjects} />
        <BuildingLayer buildings={buildings} />
        <GreenAreaLayer greenAreas={greenAreas} />
        <CellLayer
          cells={cells}
          indicator={indicator}
          maxValue={indicatorMaxValue}
          selectedCellId={selectedCellId}
        />
        <CellClickHandler cells={cells} onCellSelect={setSelectedCellId} />
      </MapContainer>

      {selectedCell && (
        <div className="absolute right-4 top-16 z-[1000]">
          <CellPanel
            cell={selectedCell}
            onClose={() => setSelectedCellId(null)}
          />
        </div>
      )}

      {cells.length > 0 && (
        <div className="absolute bottom-6 left-4 z-[1000] flex w-56 flex-col gap-3 rounded bg-white p-3 shadow">
          <IndicatorSwitcher
            indicator={indicator}
            onIndicatorChange={setIndicator}
          />
          <IndicatorLegend indicator={indicator} maxValue={indicatorMaxValue} />
        </div>
      )}

      {isCityMissing && (
        <p className="absolute left-1/2 top-4 z-[1000] -translate-x-1/2 rounded bg-white px-4 py-2 shadow">
          {translate(MapMessageKey.CITY_MISSING)}
        </p>
      )}
    </div>
  )
}
