import type { GreenAreaProperties } from '@/shared/interfaces/green-area-properties.interface'
import type { GreenAreaActions } from '../../interfaces/green-area-actions.interface'

export interface GreenAreaPopupProps {
  properties: GreenAreaProperties
  actions?: GreenAreaActions
}
