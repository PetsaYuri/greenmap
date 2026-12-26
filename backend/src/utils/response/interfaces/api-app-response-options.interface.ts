import type { HttpStatus } from '@nestjs/common'

export interface ApiAppResponseOptions {
  status?: HttpStatus.OK | HttpStatus.CREATED
  description?: string
  isArray?: boolean
  paginated?: boolean
}
