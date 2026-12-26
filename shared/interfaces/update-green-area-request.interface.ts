import type { CreateGreenAreaRequest } from './create-green-area-request.interface.js'

export type UpdateGreenAreaRequest = Partial<
  Omit<CreateGreenAreaRequest, 'geometry'>
>
