import { ApiProperty } from '@nestjs/swagger'
import { Expose } from 'class-transformer'
import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity({ name: 'model_params' })
export class ModelParam {
  @ApiProperty({ type: String, maxLength: 64, example: 'crown_share.park' })
  @PrimaryColumn({ type: 'varchar', length: 64 })
  key: string

  @ApiProperty({ type: Number, example: 0.5 })
  @Column({ type: 'double precision' })
  value: number

  @Expose({ name: 'min_value', toPlainOnly: true })
  @ApiProperty({
    name: 'min_value',
    type: Number,
    nullable: true,
    example: 0.3,
  })
  @Column({ name: 'min_value', type: 'double precision', nullable: true })
  minValue: number | null

  @Expose({ name: 'max_value', toPlainOnly: true })
  @ApiProperty({
    name: 'max_value',
    type: Number,
    nullable: true,
    example: 0.7,
  })
  @Column({ name: 'max_value', type: 'double precision', nullable: true })
  maxValue: number | null

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  @Column({ type: 'varchar', length: 255, nullable: true })
  description: string | null
}
