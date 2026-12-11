import { useEffect, useState } from 'react'
import type { BarkGroup } from '@/shared/enums/bark-group'
import type { BioCells } from '@/shared/interfaces/bio-cells.interface'
import { getBioCells } from '../api/get-bio-cells'

export function useBioCells(barkGroup: BarkGroup): BioCells | null {
  const [bioCells, setBioCells] = useState<BioCells | null>(null)

  useEffect(() => {
    let isCancelled = false

    getBioCells(barkGroup)
      .then((loadedBioCells) => {
        if (!isCancelled) {
          setBioCells(loadedBioCells)
        }
      })
      .catch(() => {})

    return () => {
      isCancelled = true
    }
  }, [barkGroup])

  return bioCells?.bark_group === barkGroup ? bioCells : null
}
