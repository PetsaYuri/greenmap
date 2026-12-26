export class ApiResponseError extends Error {
  readonly status: number
  readonly details: string | null

  constructor(status: number, details: string | null = null) {
    super(`The backend service answered with status ${status}`)
    this.name = 'ApiResponseError'
    this.status = status
    this.details = details
  }
}
