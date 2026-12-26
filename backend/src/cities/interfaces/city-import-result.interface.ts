import type { CityDto } from '../dto/city.dto.js'

export interface CityImportResult {
  city: CityDto
  created: boolean
}
