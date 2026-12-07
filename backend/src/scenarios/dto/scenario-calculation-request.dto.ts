import { ApiProperty } from '@nestjs/swagger'
import { Type } from 'class-transformer'
import { ArrayMinSize, IsArray, ValidateNested } from 'class-validator'
import { ScenarioPlantingDto } from './scenario-planting.dto.js'

export class ScenarioCalculationRequestDto {
  @ApiProperty({ type: [ScenarioPlantingDto] })
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => ScenarioPlantingDto)
  plantings: ScenarioPlantingDto[]
}
