import type { Feature, MultiPolygon } from 'geojson'
import type { ContextObjectProperties } from '@/shared/interfaces/context-object-properties.interface'

export interface ContextObjectLayerProps {
  contextObjects: Feature<MultiPolygon, ContextObjectProperties>[]
}
