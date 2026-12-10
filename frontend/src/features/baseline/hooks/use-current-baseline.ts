import { useEffect, useState } from 'react'
import type { CurrentBaseline } from '@/shared/interfaces/current-baseline.interface'
import { getCurrentBaseline } from '../api/get-current-baseline'

export function useCurrentBaseline(): CurrentBaseline | null {
  const [currentBaseline, setCurrentBaseline] =
    useState<CurrentBaseline | null>(null)

  useEffect(() => {
    let isCancelled = false

    getCurrentBaseline()
      .then((loadedBaseline) => {
        if (!isCancelled) {
          setCurrentBaseline(loadedBaseline)
        }
      })
      .catch(() => {})

    return () => {
      isCancelled = true
    }
  }, [])

  return currentBaseline
}
