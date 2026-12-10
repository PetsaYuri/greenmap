import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import type { User } from '@/shared/interfaces/user.interface'
import { logOut } from '../api/log-out'
import { loadCurrentUser } from '../utils/load-current-user'

export function useCurrentUser() {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const pathname = usePathname()

  useEffect(() => {
    let isCancelled = false

    loadCurrentUser().then((currentUser) => {
      if (!isCancelled) {
        setUser(currentUser)
        setIsLoading(false)
      }
    })

    return () => {
      isCancelled = true
    }
  }, [pathname])

  const logOutCurrentUser = async () => {
    await logOut()
    setUser(null)
  }

  return { user, isLoading, logOutCurrentUser }
}
