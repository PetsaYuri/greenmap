import type { IncomingMessage } from 'node:http'

export interface AuthenticatedRequest extends IncomingMessage {
  userId: number
}
