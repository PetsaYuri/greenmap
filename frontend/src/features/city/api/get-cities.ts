import type { City } from '@/shared/interfaces/city.interface'
import { fetchData } from '@/utils/api/fetch-data'

const CITIES_PATH = process.env.NEXT_PUBLIC_API_CITIES_PATH!

export async function getCities(): Promise<City[]> {
  const { data } = await fetchData<City[]>(CITIES_PATH)

  return data
}
