'use client'

import { useEffect } from 'react'
import { CircleMarker, useMap, useMapEvents } from 'react-leaflet'
import { DEVICE_LOCATION_ZOOM } from '../constants/device-location-zoom'
import type { LocationMapProps } from './interfaces/location-map-props.interface'

export function LocationPoint({
  location,
  deviceLocation,
  onSelect,
}: LocationMapProps) {
  const map = useMap()

  useMapEvents({
    click: ({ latlng }) =>
      onSelect({ latitude: latlng.lat, longitude: latlng.lng }),
  })

  useEffect(() => {
    if (deviceLocation) {
      map.setView(
        [deviceLocation.latitude, deviceLocation.longitude],
        DEVICE_LOCATION_ZOOM,
      )
    }
  }, [map, deviceLocation])

  if (!location) {
    return null
  }

  return (
    <CircleMarker
      center={[location.latitude, location.longitude]}
      radius={8}
      pathOptions={{ color: '#b91c1c', fillOpacity: 0.8 }}
      interactive={false}
    />
  )
}
