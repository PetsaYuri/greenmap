'use client'

import dynamic from 'next/dynamic'

export const MapLoader = dynamic(
  () => import('./map-view').then((module) => module.MapView),
  {
    ssr: false,
    loading: () => <p className="p-4">Завантаження карти…</p>,
  },
)
