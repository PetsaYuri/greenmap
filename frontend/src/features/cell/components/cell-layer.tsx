'use client'

import { GeoJSON, Pane } from 'react-leaflet'
import '../styles/cell.css'
import { getIndicatorClassIndex } from '../utils/get-indicator-class-index'
import type { CellLayerProps } from './interfaces/cell-layer-props.interface'

const CELL_PANE_NAME = 'cells'
const CELL_PANE_Z_INDEX = Number(process.env.NEXT_PUBLIC_MAP_CELLS_PANE_Z_INDEX)

export function CellLayer({ cells, indicator, maxValue }: CellLayerProps) {
  if (cells.length === 0) {
    return null
  }

  return (
    <Pane
      name={CELL_PANE_NAME}
      style={{ zIndex: CELL_PANE_Z_INDEX, pointerEvents: 'none' }}
    >
      {cells.map((cell) => {
        const value = cell.properties.indicators?.[indicator] ?? null
        const colorClassName =
          value === null
            ? 'cell-no-data'
            : `cell-class-${getIndicatorClassIndex(value, maxValue, indicator)}`

        return (
          <GeoJSON
            key={`${cell.properties.id}-${indicator}`}
            data={cell}
            style={{ className: `cell ${colorClassName}` }}
            interactive={false}
          />
        )
      })}
    </Pane>
  )
}
