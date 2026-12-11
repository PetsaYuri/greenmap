'use client'

import dynamic from 'next/dynamic'
import { MapLoading } from '@/features/map/components/map-loading'

export const LocationMapLoader = dynamic(
  () => import('./location-map').then((module) => module.LocationMap),
  {
    ssr: false,
    loading: () => <MapLoading />,
  },
)
