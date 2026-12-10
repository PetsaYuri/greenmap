'use client'

import '@geoman-io/leaflet-geoman-free'
import '@geoman-io/leaflet-geoman-free/dist/leaflet-geoman.css'
import type { Feature, Polygon } from 'geojson'
import L from 'leaflet'
import { useLocale } from 'next-intl'
import { useEffect, useEffectEvent, useRef } from 'react'
import { useMap } from 'react-leaflet'
import { GEOMAN_LANGUAGES } from '../constants/geoman-languages'
import '../styles/planting.css'
import type { PlantingDrawControlProps } from './interfaces/planting-draw-control-props.interface'

const PLANTING_PANE_NAME = 'plantings'
const PLANTING_PANE_Z_INDEX = Number(
  process.env.NEXT_PUBLIC_MAP_PLANTINGS_PANE_Z_INDEX,
)

function toPolygon(layer: L.Polygon): Polygon {
  return (layer.toGeoJSON() as Feature<Polygon>).geometry
}

export function PlantingDrawControl({
  plantings,
  selectedPlantingId,
  overlappingPlantingIds,
  isReadOnly,
  isDrawingGreenArea,
  onPlantingCreate,
  onPlantingChange,
  onPlantingRemove,
  onModeChange,
  onGreenAreaDraw,
  onGreenAreaDrawStop,
}: PlantingDrawControlProps) {
  const map = useMap()
  const locale = useLocale()
  const layersRef = useRef(new Map<string, L.Polygon>())

  const handleEdit = useEffectEvent((id: string, layer: L.Polygon) => {
    onPlantingChange(id, toPolygon(layer))
  })

  const trackLayer = useEffectEvent((id: string, layer: L.Polygon) => {
    layersRef.current.set(id, layer)
    layer.on('pm:edit', () => handleEdit(id, layer))
  })

  const handleCreate = useEffectEvent((layer: L.Polygon) => {
    if (isDrawingGreenArea) {
      layer.remove()
      onGreenAreaDraw(toPolygon(layer))

      return
    }

    const id = crypto.randomUUID()

    trackLayer(id, layer)
    onPlantingCreate(id, toPolygon(layer))
  })

  const restorePlantings = useEffectEvent(() => {
    for (const { id, geometry } of plantings) {
      const layer = L.polygon(
        L.GeoJSON.coordsToLatLngs(geometry.coordinates, 1),
        { pane: PLANTING_PANE_NAME, className: 'planting', pmIgnore: false },
      ).addTo(map)

      trackLayer(id, layer)
    }
  })

  const handleRemove = useEffectEvent((layer: L.Layer) => {
    for (const [id, plantingLayer] of layersRef.current) {
      if (plantingLayer === layer) {
        layersRef.current.delete(id)
        onPlantingRemove(id)
      }
    }
  })

  const handleModeToggle = useEffectEvent(() => {
    if (!map.pm.globalDrawModeEnabled()) {
      onGreenAreaDrawStop()
    }

    onModeChange(
      map.pm.globalDrawModeEnabled() ||
        map.pm.globalEditModeEnabled() ||
        map.pm.globalRemovalModeEnabled(),
    )
  })

  useEffect(() => {
    const layers = layersRef.current
    const pane =
      map.getPane(PLANTING_PANE_NAME) ?? map.createPane(PLANTING_PANE_NAME)

    pane.style.zIndex = String(PLANTING_PANE_Z_INDEX)
    L.PM.setOptIn(true)
    map.pm.setGlobalOptions({
      allowSelfIntersection: false,
      panes: { layerPane: PLANTING_PANE_NAME },
      pathOptions: { className: 'planting', pmIgnore: false },
    })
    restorePlantings()

    const onCreate = ({ layer }: { layer: L.Layer }) => {
      handleCreate(layer as L.Polygon)
    }
    const onRemove = ({ layer }: { layer: L.Layer }) => {
      handleRemove(layer)
    }

    map.on('pm:create', onCreate)
    map.on('pm:remove', onRemove)
    map.on('pm:globaldrawmodetoggled', handleModeToggle)
    map.on('pm:globaleditmodetoggled', handleModeToggle)
    map.on('pm:globalremovalmodetoggled', handleModeToggle)

    return () => {
      map.off('pm:create', onCreate)
      map.off('pm:remove', onRemove)
      map.off('pm:globaldrawmodetoggled', handleModeToggle)
      map.off('pm:globaleditmodetoggled', handleModeToggle)
      map.off('pm:globalremovalmodetoggled', handleModeToggle)
      layers.forEach((layer) => layer.remove())
      layers.clear()
    }
  }, [map])

  useEffect(() => {
    if (isReadOnly) {
      return
    }

    map.pm.addControls({
      position: 'topleft',
      drawPolygon: true,
      editMode: true,
      removalMode: true,
      drawMarker: false,
      drawCircleMarker: false,
      drawPolyline: false,
      drawRectangle: false,
      drawCircle: false,
      drawText: false,
      dragMode: false,
      cutPolygon: false,
      rotateMode: false,
    })

    return () => {
      map.pm.removeControls()
    }
  }, [map, isReadOnly])

  useEffect(() => {
    if (!isDrawingGreenArea) {
      return
    }

    map.pm.enableDraw('Polygon')

    return () => {
      map.pm.disableDraw()
    }
  }, [map, isDrawingGreenArea])

  useEffect(() => {
    map.pm.setLang(GEOMAN_LANGUAGES[locale] ?? 'en')
  }, [map, locale])

  useEffect(() => {
    const plantingIds = new Set(plantings.map(({ id }) => id))

    for (const [id, layer] of layersRef.current) {
      if (!plantingIds.has(id)) {
        layer.remove()
        layersRef.current.delete(id)
      }
    }
  }, [plantings])

  useEffect(() => {
    for (const [id, layer] of layersRef.current) {
      const element = layer.getElement()

      element?.classList.toggle('planting-selected', id === selectedPlantingId)
      element?.classList.toggle(
        'planting-overlapping',
        overlappingPlantingIds.has(id),
      )

      if (id === selectedPlantingId) {
        layer.bringToFront()
      }
    }
  }, [plantings, selectedPlantingId, overlappingPlantingIds])

  return null
}
