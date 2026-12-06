export function getLanguageName(locale: string): string {
  const name = new Intl.DisplayNames([locale], { type: 'language' }).of(locale)

  if (!name) {
    return locale
  }

  return name.charAt(0).toLocaleUpperCase(locale) + name.slice(1)
}
