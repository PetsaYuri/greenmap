import Image from 'next/image'
import { LANGUAGE_FLAGS } from '@/features/language/config/language-flags.config'
import type { LanguageFlagProps } from './interfaces/language-flag-props.interface'

export function LanguageFlag({ locale }: LanguageFlagProps) {
  const flag = LANGUAGE_FLAGS[locale]

  if (!flag) {
    return null
  }

  return (
    <Image
      src={flag}
      alt=""
      width={20}
      height={15}
      className="h-[15px] w-5 rounded-sm"
    />
  )
}
