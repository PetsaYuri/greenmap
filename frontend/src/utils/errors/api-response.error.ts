export class ApiResponseError extends Error {
  readonly status: number

  constructor(status: number) {
    super(`The backend service answered with status ${status}`)
    this.name = 'ApiResponseError'
    this.status = status
  }
}
