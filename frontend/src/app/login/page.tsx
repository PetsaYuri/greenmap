import { AuthForm } from '@/features/auth/components/auth-form'
import { AuthMode } from '@/features/auth/enums/auth-mode.enum'

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-100 p-4">
      <AuthForm mode={AuthMode.LOGIN} />
    </main>
  )
}
