import { area } from '@turf/area'
import { featureCollection, polygon } from '@turf/helpers'
import { intersect } from '@turf/intersect'
import type { ScenarioPlantingDraft } from '../interfaces/scenario-planting-draft.interface'

export function findOverlappingPlantingIds(
  plantings: ScenarioPlantingDraft[],
): Set<string> {
  const overlappingIds = new Set<string>()

  plantings.forEach((planting, index) => {
    plantings.slice(index + 1).forEach((otherPlanting) => {
      const intersection = intersect(
        featureCollection([
          polygon(planting.geometry.coordinates),
          polygon(otherPlanting.geometry.coordinates),
        ]),
      )

      if (intersection && area(intersection) > 0) {
        overlappingIds.add(planting.id)
        overlappingIds.add(otherPlanting.id)
      }
    })
  })

  return overlappingIds
}
