'use client'

import { useEffect } from 'react'
import { hasUnsavedPlantings } from '../utils/scenario-storage'

export function UnsavedPlantingsWarning() {
  useEffect(() => {
    function handleBeforeUnload(event: BeforeUnloadEvent) {
      if (hasUnsavedPlantings()) {
        event.preventDefault()
      }
    }

    window.addEventListener('beforeunload', handleBeforeUnload)

    return () => window.removeEventListener('beforeunload', handleBeforeUnload)
  }, [])

  return null
}
