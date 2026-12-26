import { ApiProperty } from '@nestjs/swagger'
import { Expose } from 'class-transformer'

export class ScenarioEfficiencyDto {
  @Expose({ name: 'greening_share', toPlainOnly: true })
  @ApiProperty({
    name: 'greening_share',
    type: Number,
    description: 'New green area, m² per 1 ha of plantings',
    example: 10000,
  })
  greeningShare: number

  @Expose({ name: 'crown_cover', toPlainOnly: true })
  @ApiProperty({
    name: 'crown_cover',
    type: Number,
    description: 'New crown area, m² per 1 ha of plantings',
    example: 5000,
  })
  crownCover: number

  @Expose({ name: 'access_share', toPlainOnly: true })
  @ApiProperty({
    name: 'access_share',
    type: Number,
    description: 'Buildings gaining access per 1 ha of plantings',
    example: 25,
  })
  accessShare: number

  @ApiProperty({
    type: Number,
    description:
      'Cooling weighted by the cell area, °C·ha per 1 ha of plantings',
    example: 0.025,
  })
  cooling: number

  @Expose({ name: 'co2_absorption', toPlainOnly: true })
  @ApiProperty({
    name: 'co2_absorption',
    type: Number,
    description: 'CO₂ absorption, t/year per 1 ha of plantings',
    example: 5,
  })
  co2Absorption: number

  @Expose({ name: 'pollutant_removal', toPlainOnly: true })
  @ApiProperty({
    name: 'pollutant_removal',
    type: Number,
    description: 'Pollutant removal, t/year per 1 ha of plantings',
    example: 0.05,
  })
  pollutantRemoval: number
}
