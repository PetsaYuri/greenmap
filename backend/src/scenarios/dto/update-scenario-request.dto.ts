import { PartialType } from '@nestjs/swagger'
import { CreateScenarioRequestDto } from './create-scenario-request.dto.js'

export class UpdateScenarioRequestDto extends PartialType(
  CreateScenarioRequestDto,
) {}
