import type { AppResponseBody } from '@/shared/interfaces/app-response-body.interface'

export interface ScenarioPaginationProps {
  page: number
  pagination: AppResponseBody<unknown>['pagination'] | undefined
  onPageChange: (page: number) => void
}
