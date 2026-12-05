'use client'

import { geoJSON } from 'leaflet'
import { useEffect } from 'react'
import { GeoJSON, useMap } from 'react-leaflet'
import { MAP_ATTRIBUTION } from '@/features/map/config/map.config'
import { CITY_BOUNDARY_STYLE } from '../constants/city-boundary-style'
import type { CityBoundaryLayerProps } from './interfaces/city-boundary-layer-props.interface'

export function CityBoundaryLayer({ city }: CityBoundaryLayerProps) {
  const map = useMap()

  useEffect(() => {
    map.fitBounds(geoJSON(city).getBounds())
  }, [map, city])

  return (
    <GeoJSON
      data={city}
      style={CITY_BOUNDARY_STYLE}
      attribution={MAP_ATTRIBUTION}
    />
  )
}
