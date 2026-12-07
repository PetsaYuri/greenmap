import { ApiProperty } from '@nestjs/swagger'
import { Expose, Type } from 'class-transformer'
import { ScenarioCellResultDto } from './scenario-cell-result.dto.js'
import { ScenarioSummaryDto } from './scenario-summary.dto.js'

export class ScenarioCalculationDto {
  @Expose({ name: 'baseline_version_id', toPlainOnly: true })
  @ApiProperty({ name: 'baseline_version_id', type: Number, example: 3 })
  baselineVersionId: number

  @Type(() => ScenarioCellResultDto)
  @ApiProperty({ type: [ScenarioCellResultDto] })
  cells: ScenarioCellResultDto[]

  @Type(() => ScenarioSummaryDto)
  @ApiProperty({ type: ScenarioSummaryDto })
  summary: ScenarioSummaryDto
}
