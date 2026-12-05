'use client'

import { ApiConnectionError } from '@/utils/errors/api-connection.error'

const CONNECTION_ERROR_MESSAGE =
  "Не вдалося встановити з'єднання з сервісом. Зверніться до адміністрації та спробуйте пізніше."
const GENERAL_ERROR_MESSAGE =
  'Сталася помилка під час завантаження даних. Спробуйте пізніше.'

export default function Error({
  error,
  retry,
}: {
  error: unknown
  retry: () => void
}) {
  const message =
    error instanceof ApiConnectionError
      ? CONNECTION_ERROR_MESSAGE
      : GENERAL_ERROR_MESSAGE

  return (
    <main className="flex h-screen flex-col items-center justify-center gap-4 p-4 text-center">
      <p className="max-w-md text-lg">{message}</p>
      <button
        type="button"
        onClick={() => retry()}
        className="rounded bg-green-800 px-4 py-2 text-white hover:bg-green-700"
      >
        Спробувати ще раз
      </button>
    </main>
  )
}
