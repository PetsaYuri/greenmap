import type { AirQualityPeriod } from '@/shared/enums/air-quality-period'
import type { AirQualityCells } from '@/shared/interfaces/air-quality-cells.interface'
import { fetchData } from '@/utils/api/fetch-data'

const AIR_QUALITY_CELLS_PATH =
  process.env.NEXT_PUBLIC_API_AIR_QUALITY_CELLS_PATH!

export async function getAirQualityCells(
  period: AirQualityPeriod,
): Promise<AirQualityCells> {
  const { data } = await fetchData<AirQualityCells>(AIR_QUALITY_CELLS_PATH, {
    period,
  })

  return data
}
