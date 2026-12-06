'use client'

import dynamic from 'next/dynamic'
import { MapLoading } from './map-loading'

export const MapLoader = dynamic(
  () => import('./map-view').then((module) => module.MapView),
  {
    ssr: false,
    loading: () => <MapLoading />,
  },
)
