import type { LichenDraft } from '../../interfaces/lichen-draft.interface'

export interface LichenFieldsProps {
  lichens: LichenDraft[]
  onChange: (lichens: LichenDraft[]) => void
}
