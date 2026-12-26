import { ApiPropertyOptional, PartialType } from '@nestjs/swagger'
import { Expose } from 'class-transformer'
import { IsBoolean, ValidateIf } from 'class-validator'
import { CreateScenarioRequestDto } from './create-scenario-request.dto.js'

export class UpdateScenarioRequestDto extends PartialType(
  CreateScenarioRequestDto,
) {
  @Expose({ name: 'is_published', toClassOnly: true })
  @ApiPropertyOptional({
    name: 'is_published',
    type: Boolean,
    description:
      'Whether the scenario is shown to everyone as a recommendation',
    example: true,
  })
  @ValidateIf((_, value) => value !== undefined)
  @IsBoolean()
  isPublished?: boolean
}
