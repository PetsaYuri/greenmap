'use client'

import { createContext } from 'react'
import type { CurrentUserState } from '../interfaces/current-user-state.interface'

export const CurrentUserContext = createContext<CurrentUserState | null>(null)
