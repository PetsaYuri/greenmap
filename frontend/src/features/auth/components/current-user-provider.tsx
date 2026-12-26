'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useState, type PropsWithChildren } from 'react'
import type { User } from '@/shared/interfaces/user.interface'
import { logOut } from '../api/log-out'
import { CurrentUserContext } from '../constants/current-user-context'
import { loadCurrentUser } from '../utils/load-current-user'

export function CurrentUserProvider({ children }: PropsWithChildren) {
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

  return (
    <CurrentUserContext value={{ user, isLoading, logOutCurrentUser }}>
      {children}
    </CurrentUserContext>
  )
}
