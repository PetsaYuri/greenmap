'use client'

import { GeoJSON, Pane } from 'react-leaflet'
import { IndicatorViewMode } from '../enums/indicator-view-mode.enum'
import '../styles/cell.css'
import { getIndicatorClassIndex } from '../utils/get-indicator-class-index'
import type { CellLayerProps } from './interfaces/cell-layer-props.interface'

const CELL_PANE_NAME = 'cells'
const CELL_PANE_Z_INDEX = Number(process.env.NEXT_PUBLIC_MAP_CELLS_PANE_Z_INDEX)

export function CellLayer({
  cells,
  indicator,
  maxValue,
  selectedCellId,
  cellResults,
  viewMode,
  colorClassNames,
}: CellLayerProps) {
  if (cells.length === 0) {
    return null
  }

  const getDrawOrder = (cellId: number) =>
    cellId === selectedCellId ? 2 : cellResults.has(cellId) ? 1 : 0
  const orderedCells = [...cells].sort(
    (first, second) =>
      getDrawOrder(first.properties.id) - getDrawOrder(second.properties.id),
  )

  return (
    <Pane
      name={CELL_PANE_NAME}
      style={{ zIndex: CELL_PANE_Z_INDEX, pointerEvents: 'none' }}
    >
      {orderedCells.map((cell) => {
        const result = cellResults.get(cell.properties.id)
        const value =
          result && viewMode === IndicatorViewMode.FORECAST
            ? result[indicator].forecast
            : (cell.properties.indicators?.[indicator] ?? null)
        const isSelected = cell.properties.id === selectedCellId
        const isAffected = result !== undefined
        const indicatorClassName =
          value === null
            ? 'cell-no-data'
            : `cell-class-${getIndicatorClassIndex(value, maxValue, indicator)}`
        const colorClassName = colorClassNames
          ? (colorClassNames.get(cell.properties.id) ?? 'cell-no-data')
          : indicatorClassName
        const affectedClassName = isAffected ? ' cell-affected' : ''
        const selectedClassName = isSelected ? ' cell-selected' : ''

        return (
          <GeoJSON
            key={`${cell.properties.id}-${colorClassName}-${isSelected}-${isAffected}`}
            data={cell}
            style={{
              className: `cell ${colorClassName}${affectedClassName}${selectedClassName}`,
            }}
            interactive={false}
          />
        )
      })}
    </Pane>
  )
}
