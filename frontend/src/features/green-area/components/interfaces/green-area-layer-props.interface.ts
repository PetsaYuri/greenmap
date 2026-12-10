import type { Feature, MultiPolygon } from 'geojson'
import type { GreenAreaProperties } from '@/shared/interfaces/green-area-properties.interface'
import type { GreenAreaActions } from '../../interfaces/green-area-actions.interface'

export interface GreenAreaLayerProps {
  greenAreas: Feature<MultiPolygon, GreenAreaProperties>[]
  actions?: GreenAreaActions
  arePopupsDisabled?: boolean
}
