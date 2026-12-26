import { OmitType, PartialType } from '@nestjs/swagger'
import { CreateGreenAreaRequestDto } from './create-green-area-request.dto.js'

export class UpdateGreenAreaRequestDto extends PartialType(
  OmitType(CreateGreenAreaRequestDto, ['geometry']),
  { skipNullProperties: false },
) {}
