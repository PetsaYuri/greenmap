'use client'

import 'leaflet/dist/leaflet.css'
import type { Feature, MultiPolygon } from 'geojson'
import { useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'
import { MapContainer } from 'react-leaflet'
import { getCities } from '@/features/city/api/get-cities'
import { getCity } from '@/features/city/api/get-city'
import { CityBoundaryLayer } from '@/features/city/components/city-boundary-layer'
import type { City } from '@/shared/interfaces/city.interface'
import { MapMessageKey } from '@/utils/i18n/enums/map-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import { MAP_CENTER, MAP_ZOOM } from '../config/map.config'

export function MapView() {
  const translate = useTranslations(TranslationNamespace.MAP)
  const [city, setCity] = useState<Feature<MultiPolygon, City> | null>(null)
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

        if (!isCancelled) {
          setCity(loadedCity)
        }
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
      </MapContainer>

      {isCityMissing && (
        <p className="absolute left-1/2 top-4 z-[1000] -translate-x-1/2 rounded bg-white px-4 py-2 shadow">
          {translate(MapMessageKey.CITY_MISSING)}
        </p>
      )}
    </div>
  )
}
