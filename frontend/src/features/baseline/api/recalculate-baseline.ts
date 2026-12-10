import type { BaselineRecalculation } from '@/shared/interfaces/baseline-recalculation.interface'
import { sendRequest } from '@/utils/api/send-request'

const INCREMENTAL_BASELINE_PATH =
  process.env.NEXT_PUBLIC_API_INCREMENTAL_BASELINE_PATH!
const RECALCULATION_TIMEOUT_MS = Number(
  process.env.NEXT_PUBLIC_API_RECALCULATION_TIMEOUT_MS,
)

export async function recalculateBaseline(): Promise<BaselineRecalculation> {
  const { data } = await sendRequest<BaselineRecalculation>(
    INCREMENTAL_BASELINE_PATH,
    {
      method: 'POST',
      signal: AbortSignal.timeout(RECALCULATION_TIMEOUT_MS),
    },
  )

  return data
}
