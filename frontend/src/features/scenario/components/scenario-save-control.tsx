'use client'

import { useCurrentUser } from '@/features/auth/hooks/use-current-user'
import type { ScenarioSaveProps } from './interfaces/scenario-save-props.interface'
import { ScenarioGuestMessage } from './scenario-guest-message'
import { ScenarioSaveForm } from './scenario-save-form'

export function ScenarioSaveControl(props: ScenarioSaveProps) {
  const { user, isLoading } = useCurrentUser()

  if (isLoading) {
    return null
  }

  return user ? <ScenarioSaveForm {...props} /> : <ScenarioGuestMessage />
}
