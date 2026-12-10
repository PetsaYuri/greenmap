import type { CookieSerializeOptions } from '@nestjs/common'

export interface AuthCookie {
  name: string
  value: string
  options: CookieSerializeOptions
}
