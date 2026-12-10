import { useContext } from 'react'
import { CurrentUserContext } from '../constants/current-user-context'

export function useCurrentUser() {
  return useContext(CurrentUserContext)!
}
