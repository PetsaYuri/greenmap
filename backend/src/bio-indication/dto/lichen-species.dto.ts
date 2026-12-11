import { ApiProperty } from '@nestjs/swagger'
import { Transform } from 'class-transformer'
import { IsInt, IsNotEmpty, IsString, Max, Min } from 'class-validator'
import { SURVEY_GRID_SQUARES } from '../../shared/constants/survey-grid-squares.js'

export class LichenSpeciesDto {
  @ApiProperty({ type: String, example: 'Xanthoria parietina' })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty()
  name: string

  @ApiProperty({
    type: Number,
    description: 'Grid squares where the species was found',
    minimum: 1,
    maximum: SURVEY_GRID_SQUARES,
    example: 7,
  })
  @IsInt()
  @Min(1)
  @Max(SURVEY_GRID_SQUARES)
  squares: number
}
