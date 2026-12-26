'use client'

import { canvas } from 'leaflet'
import { useMemo } from 'react'
import { GeoJSON, Pane } from 'react-leaflet'
import { CONTEXT_CATEGORY_DRAWING_ORDER } from '../constants/context-category-drawing-order'
import { CONTEXT_OBJECT_STYLES } from '../constants/context-object-styles'
import type { ContextObjectLayerProps } from './interfaces/context-object-layer-props.interface'

const CONTEXT_OBJECT_PANE_NAME = 'context-objects'
const CONTEXT_OBJECT_PANE_Z_INDEX = Number(
  process.env.NEXT_PUBLIC_MAP_CONTEXT_OBJECTS_PANE_Z_INDEX,
)

export function ContextObjectLayer({
  contextObjects,
}: ContextObjectLayerProps) {
  const categoryLayers = useMemo(() => {
    const renderer = canvas({ pane: CONTEXT_OBJECT_PANE_NAME })

    return CONTEXT_CATEGORY_DRAWING_ORDER.map((category) => ({
      category,
      data: {
        type: 'FeatureCollection' as const,
        features: contextObjects.filter(
          (contextObject) => contextObject.properties.category === category,
        ),
      },
      style: { ...CONTEXT_OBJECT_STYLES[category], renderer },
    }))
  }, [contextObjects])

  if (contextObjects.length === 0) {
    return null
  }

  return (
    <Pane
      name={CONTEXT_OBJECT_PANE_NAME}
      style={{ zIndex: CONTEXT_OBJECT_PANE_Z_INDEX }}
    >
      {categoryLayers.map(({ category, data, style }) => (
        <GeoJSON key={category} data={data} style={style} interactive={false} />
      ))}
    </Pane>
  )
}
