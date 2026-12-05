export class ApiConnectionError extends Error {
  constructor() {
    super('Cannot establish a connection with the backend service')
    this.name = 'ApiConnectionError'
  }
}
