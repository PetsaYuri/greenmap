import type { GreenAreaProperties } from '@/shared/interfaces/green-area-properties.interface'

export interface GreenAreaActions {
  onEdit: (greenArea: GreenAreaProperties) => void
  onRemoved: (id: number) => void
}
