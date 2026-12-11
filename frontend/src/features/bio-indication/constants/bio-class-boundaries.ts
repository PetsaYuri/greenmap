import { OrganismGroup } from '@/shared/enums/organism-group'

export const BIO_CLASS_BOUNDARIES: Record<OrganismGroup, number[]> = {
  [OrganismGroup.LICHENS]: [0, 10, 20, 30, 40],
  [OrganismGroup.MOSSES]: [0, 20, 40, 60, 80],
}
