import type { Feature, MultiPolygon, Polygon } from 'geojson'
import type { ScenarioPlanting } from '@/shared/interfaces/scenario-planting.interface'
import type { OpenedScenario } from '../../interfaces/opened-scenario.interface'
import type { ScenarioCalculationState } from '../../interfaces/scenario-calculation-state.interface'
import type { ScenarioPlantingDraft } from '../../interfaces/scenario-planting-draft.interface'
import type { ScenarioSaveProps } from './scenario-save-props.interface'

export interface PlantingPanelProps {
  plantings: ScenarioPlantingDraft[]
  plantableGeometries: Map<string, Feature<Polygon | MultiPolygon> | null>
  plantingAreas: Map<string, number>
  selectedPlantingId: string | null
  overlappingPlantingIds: Set<string>
  calculationState: ScenarioCalculationState
  invalidPlantingIds: Set<string>
  onPlantingSelect: (id: string | null) => void
  onPlantingUpdate: (id: string, changes: Partial<ScenarioPlanting>) => void
  onPlantingRemove: (id: string) => void
  openedScenario: OpenedScenario | null
  isReadOnly: boolean
  currentBaselineId: number | null
  onScenarioSaved: ScenarioSaveProps['onSaved']
  onScenarioClose: () => void
}
