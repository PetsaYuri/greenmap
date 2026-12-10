import type { CurrentBaseline } from '@/shared/interfaces/current-baseline.interface'
import { fetchData } from '@/utils/api/fetch-data'

const CURRENT_BASELINE_PATH = process.env.NEXT_PUBLIC_API_CURRENT_BASELINE_PATH!

export async function getCurrentBaseline(): Promise<CurrentBaseline> {
  const { data } = await fetchData<CurrentBaseline>(CURRENT_BASELINE_PATH)

  return data
}
