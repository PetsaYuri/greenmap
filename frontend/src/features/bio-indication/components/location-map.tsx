'use client'

import 'leaflet/dist/leaflet.css'
import type { Feature, MultiPolygon } from 'geojson'
import { useEffect, useState } from 'react'
import { MapContainer } from 'react-leaflet'
import { getBuildings } from '@/features/building/api/get-buildings'
import { BuildingLayer } from '@/features/building/components/building-layer'
import { getCities } from '@/features/city/api/get-cities'
import { getCity } from '@/features/city/api/get-city'
import { CityBoundaryLayer } from '@/features/city/components/city-boundary-layer'
import { getGreenAreas } from '@/features/green-area/api/get-green-areas'
import { GreenAreaLayer } from '@/features/green-area/components/green-area-layer'
import { MAP_CENTER, MAP_ZOOM } from '@/features/map/config/map.config'
import type { City } from '@/shared/interfaces/city.interface'
import type { GreenAreaProperties } from '@/shared/interfaces/green-area-properties.interface'
import type { LocationMapProps } from './interfaces/location-map-props.interface'
import { LocationPoint } from './location-point'

export function LocationMap(props: LocationMapProps) {
  const [city, setCity] = useState<Feature<MultiPolygon, City> | null>(null)
  const [greenAreas, setGreenAreas] = useState<
    Feature<MultiPolygon, GreenAreaProperties>[]
  >([])
  const [buildings, setBuildings] = useState<Feature<MultiPolygon>[]>([])
  const [loadError, setLoadError] = useState<unknown>(null)

  useEffect(() => {
    async function loadCity() {
      const [firstCity] = await getCities()

      if (!firstCity) {
        return
      }

      setCity(await getCity(firstCity.id))

      await Promise.all([
        getGreenAreas(firstCity.id).then(setGreenAreas),
        getBuildings(firstCity.id).then(setBuildings),
      ])
    }

    loadCity().catch(setLoadError)
  }, [])

  if (loadError) {
    throw loadError
  }

  return (
    <MapContainer
      center={MAP_CENTER}
      zoom={MAP_ZOOM}
      className="h-80 w-full rounded border border-gray-300 bg-zinc-100"
    >
      {city && <CityBoundaryLayer city={city} />}
      <BuildingLayer buildings={buildings} />
      <GreenAreaLayer greenAreas={greenAreas} arePopupsDisabled />
      <LocationPoint {...props} />
    </MapContainer>
  )
}
