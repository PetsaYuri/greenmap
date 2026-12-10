import { UserMenu } from '@/features/auth/components/user-menu'
import { LanguageSwitcher } from '@/features/language/components/language-switcher'
import { MapLoader } from '@/features/map/components/map-loader'

export default function Home() {
  const locales = process.env.SUPPORTED_LOCALES!.split(',')

  return (
    <main className="relative h-screen w-screen">
      <div className="absolute right-4 top-4 z-[1000] flex items-start gap-2">
        <UserMenu />
        <LanguageSwitcher locales={locales} />
      </div>
      <MapLoader />
    </main>
  )
}
