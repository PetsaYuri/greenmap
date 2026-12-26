import type { ScenarioListItem } from '@/shared/interfaces/scenario-list-item.interface'

export interface ScenarioListEntryProps {
  scenario: ScenarioListItem
  onOpen: () => void
}
