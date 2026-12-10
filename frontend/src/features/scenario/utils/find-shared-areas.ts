import { area } from '@turf/area'
import { featureCollection, polygon } from '@turf/helpers'
import { intersect } from '@turf/intersect'
import type { ScenarioPlanting } from '@/shared/interfaces/scenario-planting.interface'

export function findSharedAreas(
  first: ScenarioPlanting[],
  second: ScenarioPlanting[],
) {
  return first.flatMap((planting) =>
    second.flatMap((otherPlanting) => {
      const intersection = intersect(
        featureCollection([
          polygon(planting.geometry.coordinates),
          polygon(otherPlanting.geometry.coordinates),
        ]),
      )

      return intersection && area(intersection) > 0 ? [intersection] : []
    }),
  )
}
