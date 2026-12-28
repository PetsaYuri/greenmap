'use client'

import 'leaflet/dist/leaflet.css'
import type { Feature, MultiPolygon, Polygon } from 'geojson'
import { useTranslations } from 'next-intl'
import { useEffect, useMemo, useState } from 'react'
import { GeoJSON, MapContainer } from 'react-leaflet'
import { AirQualityDetails } from '@/features/air-quality/components/air-quality-details'
import { AirQualityLegend } from '@/features/air-quality/components/air-quality-legend'
import { AirStationLayer } from '@/features/air-quality/components/air-station-layer'
import type { AirPollutant } from '@/features/air-quality/enums/air-pollutant.enum'
import { useAirQualityCells } from '@/features/air-quality/hooks/use-air-quality-cells'
import { useAirStations } from '@/features/air-quality/hooks/use-air-stations'
import { toAirClassNames } from '@/features/air-quality/utils/to-air-class-names'
import { useCurrentUser } from '@/features/auth/hooks/use-current-user'
import { BaselineRecalculationControl } from '@/features/baseline/components/baseline-recalculation-control'
import { BioDetails } from '@/features/bio-indication/components/bio-details'
import { BioLegend } from '@/features/bio-indication/components/bio-legend'
import { useBioCells } from '@/features/bio-indication/hooks/use-bio-cells'
import { toBioClassNames } from '@/features/bio-indication/utils/to-bio-class-names'
import { CurrentBaselineLabel } from '@/features/baseline/components/current-baseline-label'
import { useCurrentBaseline } from '@/features/baseline/hooks/use-current-baseline'
import { getBuildings } from '@/features/building/api/get-buildings'
import { BuildingLayer } from '@/features/building/components/building-layer'
import { getCells } from '@/features/cell/api/get-cells'
import { CellClickHandler } from '@/features/cell/components/cell-click-handler'
import { CellLayer } from '@/features/cell/components/cell-layer'
import { CellPanel } from '@/features/cell/components/cell-panel'
import { IndicatorLegend } from '@/features/cell/components/indicator-legend'
import { IndicatorSwitcher } from '@/features/cell/components/indicator-switcher'
import { IndicatorViewModeSwitch } from '@/features/cell/components/indicator-view-mode-switch'
import { CellIndicator } from '@/features/cell/enums/cell-indicator.enum'
import { IndicatorViewMode } from '@/features/cell/enums/indicator-view-mode.enum'
import { getIndicatorMaxValue } from '@/features/cell/utils/get-indicator-max-value'
import { getCities } from '@/features/city/api/get-cities'
import { getCity } from '@/features/city/api/get-city'
import { CityBoundaryLayer } from '@/features/city/components/city-boundary-layer'
import { getContextObjects } from '@/features/context-object/api/get-context-objects'
import { ContextObjectLayer } from '@/features/context-object/components/context-object-layer'
import { getGreenAreas } from '@/features/green-area/api/get-green-areas'
import { GreenAreaDrawButton } from '@/features/green-area/components/green-area-draw-button'
import { GreenAreaForm } from '@/features/green-area/components/green-area-form'
import { GreenAreaLayer } from '@/features/green-area/components/green-area-layer'
import { useGreenAreaEditing } from '@/features/green-area/hooks/use-green-area-editing'
import { PlantableAreaLayer } from '@/features/scenario/components/plantable-area-layer'
import { PlantingDrawControl } from '@/features/scenario/components/planting-draw-control'
import { PlantingPanel } from '@/features/scenario/components/planting-panel'
import { ScenarioResultsPanel } from '@/features/scenario/components/scenario-results-panel'
import { useScenarioCalculation } from '@/features/scenario/hooks/use-scenario-calculation'
import { useStoredOpenedScenario } from '@/features/scenario/hooks/use-stored-opened-scenario'
import { useStoredPlantings } from '@/features/scenario/hooks/use-stored-plantings'
import type { ScenarioPlantingDraft } from '@/features/scenario/interfaces/scenario-planting-draft.interface'
import { areSamePlantings } from '@/features/scenario/utils/are-same-plantings'
import { findOverlappingPlantingIds } from '@/features/scenario/utils/find-overlapping-planting-ids'
import { getPlantableGeometry } from '@/features/scenario/utils/get-plantable-geometry'
import { toOpenedScenario } from '@/features/scenario/utils/to-opened-scenario'
import { toUnplantableAreas } from '@/features/scenario/utils/to-unplantable-areas'
import { AgeCategory } from '@/shared/enums/age-category'
import { AirQualityPeriod } from '@/shared/enums/air-quality-period'
import { BarkGroup } from '@/shared/enums/bark-group'
import { GreenType } from '@/shared/enums/green-type'
import type { OrganismGroup } from '@/shared/enums/organism-group'
import { UserRole } from '@/shared/enums/user-role'
import type { CellProperties } from '@/shared/interfaces/cell-properties.interface'
import type { City } from '@/shared/interfaces/city.interface'
import type { ContextObjectProperties } from '@/shared/interfaces/context-object-properties.interface'
import type { GreenAreaProperties } from '@/shared/interfaces/green-area-properties.interface'
import type { ScenarioPlanting } from '@/shared/interfaces/scenario-planting.interface'
import type { Scenario } from '@/shared/interfaces/scenario.interface'
import { MapMessageKey } from '@/utils/i18n/enums/map-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import { MAP_CENTER, MAP_ZOOM } from '../config/map.config'
import { MapDataLoading } from './map-data-loading'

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
  const [pollutant, setPollutant] = useState<AirPollutant | null>(null)
  const [airQualityPeriod, setAirQualityPeriod] = useState(AirQualityPeriod.DAY)
  const airQualityCells = useAirQualityCells(airQualityPeriod)
  const [organismGroup, setOrganismGroup] = useState<OrganismGroup | null>(null)
  const [barkGroup, setBarkGroup] = useState(BarkGroup.SUBNEUTRAL)
  const bioCells = useBioCells(barkGroup)
  const airStations = useAirStations()
  const [viewMode, setViewMode] = useState(IndicatorViewMode.FORECAST)
  const [selectedCellId, setSelectedCellId] = useState<number | null>(null)
  const [areResultsCollapsed, setAreResultsCollapsed] = useState(false)
  const [plantings, setPlantings] = useStoredPlantings()
  const [storedScenario, setStoredScenario] = useStoredOpenedScenario()
  const { user } = useCurrentUser()
  const isAdmin = user?.role === UserRole.ADMIN
  const [baselineRevision, setBaselineRevision] = useState(0)
  const currentBaseline = useCurrentBaseline(baselineRevision)
  const greenAreaEditing = useGreenAreaEditing()
  const [selectedPlantingId, setSelectedPlantingId] = useState<string | null>(
    null,
  )
  const [isDrawingModeOn, setIsDrawingModeOn] = useState(false)
  const [isCityMissing, setIsCityMissing] = useState(false)
  const [isDataLoading, setIsDataLoading] = useState(true)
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
      } finally {
        if (!isCancelled) {
          setIsDataLoading(false)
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

  const airClassNames = useMemo(
    () => (pollutant ? toAirClassNames(airQualityCells, pollutant) : null),
    [airQualityCells, pollutant],
  )

  const bioClassNames = useMemo(
    () =>
      organismGroup
        ? toBioClassNames(bioCells?.cells ?? [], organismGroup)
        : null,
    [bioCells, organismGroup],
  )

  const selectedCell = useMemo(
    () => cells.find((cell) => cell.properties.id === selectedCellId) ?? null,
    [cells, selectedCellId],
  )

  const overlappingPlantingIds = useMemo(
    () => findOverlappingPlantingIds(plantings),
    [plantings],
  )

  const unplantableAreas = useMemo(
    () => toUnplantableAreas(buildings, contextObjects),
    [buildings, contextObjects],
  )

  const plantableGeometries = useMemo(
    () =>
      new Map(
        plantings.map(({ id, geometry }) => [
          id,
          getPlantableGeometry(geometry, unplantableAreas),
        ]),
      ),
    [plantings, unplantableAreas],
  )

  const invalidPlantingIds = useMemo(
    () =>
      new Set(
        plantings
          .filter(
            ({ id }) =>
              overlappingPlantingIds.has(id) || !plantableGeometries.get(id),
          )
          .map(({ id }) => id),
      ),
    [plantings, overlappingPlantingIds, plantableGeometries],
  )

  const calculablePlantings = useMemo(
    () => plantings.filter(({ id }) => !invalidPlantingIds.has(id)),
    [plantings, invalidPlantingIds],
  )

  const openedScenario =
    storedScenario &&
    (storedScenario.ownerId === null || storedScenario.ownerId === user?.id)
      ? storedScenario
      : null
  const isReadOnly = openedScenario?.ownerId === null && !user
  const savedCalculation =
    openedScenario &&
    calculablePlantings.length === plantings.length &&
    areSamePlantings(plantings, openedScenario.savedPlantings)
      ? openedScenario.forecast
      : null

  const calculationState = useScenarioCalculation(
    calculablePlantings,
    savedCalculation,
  )
  const { calculation } = calculationState

  const plantingAreas = useMemo(
    () =>
      new Map(
        calculation?.plantings.map((plantingArea, index) => [
          calculablePlantings[index].id,
          plantingArea.plantable_area_square_meters,
        ]),
      ),
    [calculation, calculablePlantings],
  )

  const cellResults = useMemo(
    () => new Map(calculation?.cells.map((result) => [result.id, result])),
    [calculation],
  )

  const selectedCellResult = useMemo(
    () => calculation?.cells.find(({ id }) => id === selectedCellId) ?? null,
    [calculation, selectedCellId],
  )

  const addPlanting = (id: string, geometry: Polygon) => {
    setPlantings((current) => [
      ...current,
      {
        id,
        geometry,
        type: GreenType.PARK,
        crown_share: null,
        age: AgeCategory.MATURE,
      },
    ])
  }

  const updatePlanting = (id: string, changes: Partial<ScenarioPlanting>) => {
    setPlantings((current) =>
      current.map((planting) =>
        planting.id === id ? { ...planting, ...changes } : planting,
      ),
    )
  }

  const removePlanting = (id: string) => {
    setPlantings((current) => current.filter((planting) => planting.id !== id))
    setSelectedPlantingId((current) => (current === id ? null : current))
  }

  const handleScenarioSaved = (
    scenario: Scenario,
    savedPlantings: ScenarioPlantingDraft[],
  ) => {
    setStoredScenario(toOpenedScenario(scenario, savedPlantings, user!.id))
  }

  const closeScenario = () => {
    setStoredScenario(null)
    setPlantings([])
    setSelectedPlantingId(null)
  }

  const handleGreenAreaSaved = (
    saved: Feature<MultiPolygon, GreenAreaProperties>,
  ) => {
    setGreenAreas((current) => [
      ...current.filter(
        ({ properties }) => properties.id !== saved.properties.id,
      ),
      saved,
    ])
    greenAreaEditing.close()
  }

  const handleGreenAreaRemoved = (id: number) => {
    setGreenAreas((current) =>
      current.filter(({ properties }) => properties.id !== id),
    )

    if (greenAreaEditing.editedGreenArea?.id === id) {
      greenAreaEditing.close()
    }
  }

  const handleRecalculated = () => {
    setBaselineRevision((current) => current + 1)
    setPlantings((current) => [...current])

    getCells(city!.properties.id).then(setCells).catch(setLoadError)
  }

  if (loadError) {
    throw loadError
  }

  return (
    <div className="relative h-full w-full">
      <MapContainer
        center={MAP_CENTER}
        zoom={MAP_ZOOM}
        pmIgnore={false}
        className="h-full w-full bg-zinc-100"
      >
        {city && <CityBoundaryLayer city={city} />}
        <ContextObjectLayer contextObjects={contextObjects} />
        <BuildingLayer buildings={buildings} />
        <GreenAreaLayer
          greenAreas={greenAreas}
          arePopupsDisabled={isDrawingModeOn}
          actions={
            isAdmin
              ? {
                  onEdit: greenAreaEditing.edit,
                  onRemoved: handleGreenAreaRemoved,
                }
              : undefined
          }
        />
        {isAdmin && greenAreaEditing.newGeometry && (
          <GeoJSON
            data={greenAreaEditing.newGeometry}
            style={{ className: 'green-area-draft' }}
            interactive={false}
          />
        )}
        <CellLayer
          cells={cells}
          indicator={indicator}
          maxValue={indicatorMaxValue}
          selectedCellId={selectedCellId}
          cellResults={cellResults}
          viewMode={viewMode}
          colorClassNames={airClassNames ?? bioClassNames}
        />
        {pollutant && (
          <AirStationLayer
            stations={airStations}
            arePopupsDisabled={isDrawingModeOn}
          />
        )}
        {!isDrawingModeOn && (
          <CellClickHandler cells={cells} onCellSelect={setSelectedCellId} />
        )}
        <PlantableAreaLayer
          plantableGeometries={plantableGeometries}
          overlappingPlantingIds={overlappingPlantingIds}
        />
        {city && (
          <PlantingDrawControl
            plantings={plantings}
            selectedPlantingId={selectedPlantingId}
            overlappingPlantingIds={overlappingPlantingIds}
            isReadOnly={isReadOnly}
            onPlantingCreate={addPlanting}
            onPlantingChange={(id, geometry) =>
              updatePlanting(id, { geometry })
            }
            onPlantingRemove={removePlanting}
            onModeChange={setIsDrawingModeOn}
            isDrawingGreenArea={greenAreaEditing.isDrawing}
            onGreenAreaDraw={greenAreaEditing.finishDrawing}
            onGreenAreaDrawStop={greenAreaEditing.stopDrawing}
          />
        )}
      </MapContainer>

      {city && (
        <div
          className={`absolute left-14 top-3 z-[1000] flex ${pollutant || organismGroup ? 'max-h-[calc(100%-31rem)]' : 'max-h-[calc(100%-28.5rem)]'}`}
        >
          <PlantingPanel
            plantings={plantings}
            plantableGeometries={plantableGeometries}
            plantingAreas={plantingAreas}
            selectedPlantingId={selectedPlantingId}
            overlappingPlantingIds={overlappingPlantingIds}
            calculationState={calculationState}
            invalidPlantingIds={invalidPlantingIds}
            onPlantingSelect={setSelectedPlantingId}
            onPlantingUpdate={updatePlanting}
            onPlantingRemove={removePlanting}
            openedScenario={openedScenario}
            isReadOnly={isReadOnly}
            currentBaselineId={currentBaseline?.id ?? null}
            onScenarioSaved={handleScenarioSaved}
            onScenarioClose={closeScenario}
          />
        </div>
      )}

      <div
        className={`pointer-events-none absolute right-4 z-[1000] flex flex-col items-end gap-2 ${isAdmin ? 'top-3' : 'top-16'}`}
      >
        {isAdmin && city && (
          <div className="pointer-events-auto flex w-64 flex-col gap-2 rounded bg-white p-3 text-sm text-gray-900 shadow">
            {greenAreaEditing.isFormOpen ? (
              <GreenAreaForm
                key={greenAreaEditing.editedGreenArea?.id ?? 'new'}
                greenArea={greenAreaEditing.editedGreenArea}
                geometry={greenAreaEditing.newGeometry}
                onSaved={handleGreenAreaSaved}
                onCancel={greenAreaEditing.close}
              />
            ) : (
              <GreenAreaDrawButton
                isDrawing={greenAreaEditing.isDrawing}
                onStart={greenAreaEditing.startDrawing}
                onStop={greenAreaEditing.stopDrawing}
              />
            )}
            <BaselineRecalculationControl onRecalculated={handleRecalculated} />
          </div>
        )}
        {selectedCell && !(isAdmin && greenAreaEditing.isFormOpen) && (
          <div className="pointer-events-auto">
            <CellPanel
              cell={selectedCell}
              result={selectedCellResult}
              onClose={() => setSelectedCellId(null)}
            >
              {organismGroup ? (
                <BioDetails
                  cellId={selectedCell.properties.id}
                  barkGroup={barkGroup}
                  bioCells={bioCells}
                />
              ) : (
                <AirQualityDetails
                  cell={
                    airQualityCells.find(({ id }) => id === selectedCellId) ??
                    null
                  }
                  period={airQualityPeriod}
                />
              )}
            </CellPanel>
          </div>
        )}
      </div>

      {calculation && (
        <div className="pointer-events-none absolute bottom-6 left-[24.5rem] right-[22rem] top-1/2 z-[1000] flex items-end justify-center">
          <ScenarioResultsPanel
            calculation={calculation}
            indicator={indicator}
            selectedCellId={selectedCellId}
            isCollapsed={areResultsCollapsed}
            onCellSelect={setSelectedCellId}
            onCollapseToggle={() =>
              setAreResultsCollapsed((current) => !current)
            }
          />
        </div>
      )}

      {cells.length > 0 && (
        <div className="absolute bottom-6 left-4 z-[1000] flex w-64 flex-col gap-3 rounded bg-white p-3 shadow">
          <IndicatorSwitcher
            indicator={indicator}
            pollutant={pollutant}
            organismGroup={organismGroup}
            onIndicatorChange={setIndicator}
            onPollutantChange={setPollutant}
            onOrganismGroupChange={setOrganismGroup}
          />
          {organismGroup ? (
            <BioLegend
              organismGroup={organismGroup}
              barkGroup={barkGroup}
              onBarkGroupChange={setBarkGroup}
            />
          ) : pollutant ? (
            <AirQualityLegend
              pollutant={pollutant}
              period={airQualityPeriod}
              onPeriodChange={setAirQualityPeriod}
            />
          ) : (
            <>
              {calculation && (
                <IndicatorViewModeSwitch
                  viewMode={viewMode}
                  onViewModeChange={setViewMode}
                />
              )}
              <IndicatorLegend
                indicator={indicator}
                maxValue={indicatorMaxValue}
              />
              {currentBaseline && (
                <CurrentBaselineLabel version={currentBaseline.id} />
              )}
            </>
          )}
        </div>
      )}

      {isDataLoading && <MapDataLoading />}

      {isCityMissing && (
        <p className="absolute left-1/2 top-4 z-[1000] -translate-x-1/2 rounded bg-white px-4 py-2 shadow">
          {translate(MapMessageKey.CITY_MISSING)}
        </p>
      )}
    </div>
  )
}
