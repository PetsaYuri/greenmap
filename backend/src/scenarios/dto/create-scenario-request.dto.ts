import { ApiProperty } from '@nestjs/swagger'
import { Transform } from 'class-transformer'
import { IsNotEmpty, IsString } from 'class-validator'
import { ScenarioCalculationRequestDto } from './scenario-calculation-request.dto.js'

export class CreateScenarioRequestDto extends ScenarioCalculationRequestDto {
  @ApiProperty({
    type: String,
    description:
      'Name of the scenario, its maximum length is set by SCENARIO_NAME_MAX_LENGTH',
    example: 'Park near the embankment',
  })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty()
  name: string
}
