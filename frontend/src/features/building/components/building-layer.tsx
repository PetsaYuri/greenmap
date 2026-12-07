'use client'

import { canvas } from 'leaflet'
import { useMemo } from 'react'
import { GeoJSON, Pane } from 'react-leaflet'
import { BUILDING_STYLE } from '../constants/building-style'
import type { BuildingLayerProps } from './interfaces/building-layer-props.interface'

const BUILDING_PANE_NAME = 'buildings'
const BUILDING_PANE_Z_INDEX = Number(
  process.env.NEXT_PUBLIC_MAP_BUILDINGS_PANE_Z_INDEX,
)

export function BuildingLayer({ buildings }: BuildingLayerProps) {
  const style = useMemo(
    () => ({
      ...BUILDING_STYLE,
      renderer: canvas({ pane: BUILDING_PANE_NAME }),
    }),
    [],
  )
  const data = useMemo(
    () => ({ type: 'FeatureCollection' as const, features: buildings }),
    [buildings],
  )

  if (buildings.length === 0) {
    return null
  }

  return (
    <Pane name={BUILDING_PANE_NAME} style={{ zIndex: BUILDING_PANE_Z_INDEX }}>
      <GeoJSON data={data} style={style} interactive={false} />
    </Pane>
  )
}
