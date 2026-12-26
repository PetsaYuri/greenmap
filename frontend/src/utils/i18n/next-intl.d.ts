import type messages from '../../../messages/uk.json'

declare module 'next-intl' {
  interface AppConfig {
    Messages: typeof messages
  }
}
