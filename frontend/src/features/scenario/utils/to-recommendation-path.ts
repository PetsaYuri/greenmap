import { PAGE_PATHS } from '@/utils/constants/page-paths'

export function toRecommendationPath(publicCode: string): string {
  return `${PAGE_PATHS.RECOMMENDATIONS}/${publicCode}`
}
