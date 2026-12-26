import { ApiProperty } from '@nestjs/swagger'
import type { ScenarioCalculation } from '../../shared/interfaces/scenario-calculation.interface.js'
import type { ScenarioPlanting } from '../../shared/interfaces/scenario-planting.interface.js'
import { ScenarioCalculationDto } from './scenario-calculation.dto.js'
import { ScenarioListItemDto } from './scenario-list-item.dto.js'
import { ScenarioPlantingDto } from './scenario-planting.dto.js'

export class ScenarioDto extends ScenarioListItemDto {
  @ApiProperty({ type: [ScenarioPlantingDto] })
  plantings: ScenarioPlanting[]

  @ApiProperty({ type: ScenarioCalculationDto })
  forecast: ScenarioCalculation
}
