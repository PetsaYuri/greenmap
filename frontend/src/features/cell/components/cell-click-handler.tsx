'use client'

import { useMapEvents } from 'react-leaflet'
import { findCellAtPoint } from '../utils/find-cell-at-point'
import type { CellClickHandlerProps } from './interfaces/cell-click-handler-props.interface'

export function CellClickHandler({
  cells,
  onCellSelect,
}: CellClickHandlerProps) {
  useMapEvents({
    preclick: ({ latlng }) => {
      onCellSelect(findCellAtPoint(cells, latlng)?.properties.id ?? null)
    },
  })

  return null
}
